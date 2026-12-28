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


t = ints(1, 1, 30)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 9, "nine numbers in a case's first line")
    B, K, d, M = (int(x) for x in head[:4])
    b0, b1, end, rho, s = (float(x) for x in head[4:])
    need(1 <= B <= 2000 and 1 <= K <= 60 and 1 <= d <= 8 and 1 <= M <= 40, "sizes in range")
    need(0.1 <= b0 <= b1 <= 20 and 0.001 <= end <= 0.5 and 0.5 <= rho <= 3 and 0 <= s <= 2, "settings in range")
    total += B * K * d * (M + 1)
    for _ in range(K):
        row = line().split()
        need(len(row) == d + 1 and 0.01 <= float(row[0]) <= 100, "a weight and a centre")
        need(all(-20 <= float(x) <= 20 for x in row[1:]), "a centre from -20 to 20")
    for _ in range(B):
        row = line().split()
        need(len(row) == d and all(-20 <= float(x) <= 20 for x in row), "a point from -20 to 20")
need(total <= 40000000, "the sum of B * K * d * (M + 1) is at most 40000000")

need(AT == len(DATA), "extra lines at the end")
