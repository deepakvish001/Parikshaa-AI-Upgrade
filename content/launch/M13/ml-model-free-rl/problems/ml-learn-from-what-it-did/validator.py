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
    S, A, start, n = ints(4, 0, 40000)
    need(1 <= S <= 12 and 1 <= A <= 5 and 0 <= start < S and n >= 1, "S, A, start or n out of range")
    total += n
    row = [float(x) for x in line().split()]
    need(len(row) == 3 and 0 < row[0] <= 1 and 0 <= row[1] <= 0.99 and 0 <= row[2] <= 1, "alpha, gamma or eps out of range")
    for _ in range(S):
        ints(A, -1, S - 1)
    for _ in range(S):
        ints(A, -50, 50)
    for _ in range(n + 1):
        row = [float(x) for x in line().split()]
        need(len(row) == 2 and all(0 <= x < 1 for x in row), "u and v from 0 to below 1")
need(total <= 40000, "the sum of n is at most 40000")

need(AT == len(DATA), "extra lines at the end")
