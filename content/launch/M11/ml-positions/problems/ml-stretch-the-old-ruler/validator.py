import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 8, "eight numbers in a case's first line")
    B, nq, nk, d, old, base = [int(x) for x in head[:6]]
    slow, fast = float(head[6]), float(head[7])
    need(1 <= B <= 8 and 1 <= nq <= 1000 and 1 <= nk <= 1000 and 2 <= d <= 32 and d % 2 == 0, "sizes in range")
    need(1 <= old <= 100000 and 2 <= base <= 100000, "old_len and base in range")
    need(0.01 <= slow and fast <= 1000 and fast >= 1.5 * slow - 1e-9, "slow and fast in range")
    total += B * (nq + nk) * d
    for _ in range(B):
        N = ints(1, 1, min(100000, 64 * old))[0]
        for _ in range(nq + nk):
            row = line().split()
            need(len(row) == d + 1 and 0 <= int(row[0]) < N and all(-10 <= float(x) <= 10 for x in row[1:]), "a position and d numbers")
need(total <= 120000, "the sum of B (nq + nk) d is at most 120000")

need(AT == len(DATA), "extra lines at the end")
