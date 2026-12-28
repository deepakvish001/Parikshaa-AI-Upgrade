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


def floats(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(v) <= hi for v in row), "%d numbers from %g to %g" % (count, lo, hi))


for _ in range(t):
    T, J, R, B, D, M = ints(6, 1, 100000)
    need(J <= T <= 1000 and R <= 20 and B <= 2000 and D <= 40, "the limits of T, J, R, B and D")
    need(M == 1 + T + max(0, T // J - 1) * (R - 1) * (J + 1), "M is one block and one for each move")
    total += M * B * D
    need(total <= 100000, "the sum of M * B * D is at most 100000")
    floats(T, 0.0001, 0.5)
    floats(D, -10, 10)
    ints(D, 0, 1)
    for _ in range(D + 1):
        floats(D, -10, 10)
    for _ in range(M):
        floats(B * D, -10, 10)

need(AT == len(DATA), "extra lines at the end")
