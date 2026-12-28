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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "B N D c v")
    B, N, D = int(head[0]), int(head[1]), int(head[2])
    need(1 <= B <= 12 and 1 <= N <= 20000 and 1 <= D <= 60, "sizes")
    need(0 <= float(head[3]) <= 2 and 0 <= float(head[4]) <= 2, "costs from 0 to 2")
    total += N
    r = [float(x) for x in line().split()]
    need(len(r) == B and all(0 <= x <= 1 for x in r), "B chances from 0 to 1")
    need(all(a >= b for a, b in zip(r, r[1:])), "the chances fall")
    need(sum(r) <= 1 + 1e-9, "the chances sum to at most 1")
need(total <= 20000, "the sum of N is at most 20000")

need(AT == len(DATA), "extra lines at the end")
