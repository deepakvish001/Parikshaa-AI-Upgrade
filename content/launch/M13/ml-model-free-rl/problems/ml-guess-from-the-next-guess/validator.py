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
    row = line().split()
    need(len(row) == 4, "S, n, alpha and gamma")
    S, n, alpha, gamma = int(row[0]), int(row[1]), float(row[2]), float(row[3])
    need(1 <= S <= 40 and 1 <= n <= 50000, "S or n out of range")
    need(0 < alpha <= 1 and 0 <= gamma <= 1, "alpha or gamma out of range")
    total += n
    ints(S, 0, 1000)
    for _ in range(n):
        s, r, z = ints(3, -1, 100)
        need(0 <= s < S and 1 <= r <= 100 and -1 <= z < S, "a move is out of range")
need(total <= 50000, "the sum of n is at most 50000")

need(AT == len(DATA), "extra lines at the end")
