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


def row(d, lo, hi):
    r = [float(v) for v in line().split()]
    need(len(r) == d and all(lo <= v <= hi for v in r), "d numbers in range")
    return r


for _ in range(t):
    head = line().split()
    need(len(head) == 5, "five numbers")
    d, most = int(head[0]), int(head[1])
    floor, share, tol = map(float, head[2:])
    need(1 <= d <= 40 and 0 <= most <= 60, "d and most in range")
    need(0.01 <= floor <= 10 and 0.0001 <= share <= 0.4 and 0.001 <= tol <= 1, "floor, share and tol in range")
    M = [row(d, -20, 20) for _ in range(d)]
    need(all(M[i][j] == M[j][i] for i in range(d) for j in range(i)), "A is symmetric")
    row(d, -100, 100)
    row(d, 0.1, 10)
    row(d, -20, 20)

need(AT == len(DATA), "extra lines at the end")
