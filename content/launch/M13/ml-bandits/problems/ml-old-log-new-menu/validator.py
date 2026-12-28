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


cases = ints(1, 1, 60)[0]
total = 0
for _ in range(cases):
    n, X, S, M = ints(4, 1, 30000)
    need(X <= 12 and S <= 20 and M <= 40, "X, S or M is too large")
    total += n
    for _ in range(n):
        x, s, p, r = line().split()
        need(1 <= int(x) <= X and 1 <= int(s) <= S, "no such period or snack")
        need(0.01 <= float(p) <= 1 and 0 <= float(r) <= 5, "p or stars out of range")
    for _ in range(X):
        row = [float(v) for v in line().split()]
        need(len(row) == S and all(0 <= v <= 5 for v in row), "a row of guesses")
    for _ in range(M * X):
        row = [float(v) for v in line().split()]
        need(len(row) == S and all(v >= 0 for v in row) and abs(sum(row) - 1) < 1e-6, "a menu row adds up to 1")
need(total <= 30000, "the sum of n is at most 30000")

need(AT == len(DATA), "extra lines at the end")
