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
    need(len(row) == 6, "S, A, n, passes, alpha and gamma")
    S, A, n, passes = (int(x) for x in row[:4])
    need(1 <= S <= 57 and 1 <= A <= 4 and n >= 1 and passes >= 1, "S, A, n or passes out of range")
    need(0 < float(row[4]) <= 1 and 0 <= float(row[5]) <= 0.99, "alpha or gamma out of range")
    total += n * passes
    need(total <= 60000, "the sum of n times passes is at most 60000")
    for _ in range(n):
        s, a, r, z, flag = ints(5, -100, 100)
        need(0 <= s < S and 0 <= a < A and 0 <= z < S and 0 <= flag <= 2, "a log row is out of range")

need(AT == len(DATA), "extra lines at the end")
