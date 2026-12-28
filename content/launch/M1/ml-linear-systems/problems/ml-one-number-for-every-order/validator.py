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


P = 2147483629
t = ints(1, 1, 60)[0]
squares = total = 0
for _ in range(t):
    n, k, m = ints(3, 1, 30000)
    need(n <= 150 and m <= 4, "n is at most 150 and m at most 4")
    squares += n * n
    total += k
    M = [[v % P for v in ints(n, -999, 999)] for _ in range(n)]
    for c in range(n):
        p = next((i for i in range(c, n) if M[i][c]), None)
        need(p is not None, "A has exactly one plan for each order")
        M[c], M[p] = M[p], M[c]
        inv = pow(M[c][c], P - 2, P)
        top = M[c]
        for i in range(c + 1, n):
            if M[i][c]:
                f = M[i][c] * inv % P
                M[i] = [(v - f * u) % P for v, u in zip(M[i], top)]
    ints(n, 1, 5000)
    for _ in range(k):
        row = ints(2 * m, 0, 149)
        need(all(v < n for v in row[::2]) and all(1 <= v <= 50 for v in row[1::2]), "items from 0 to n-1, counts from 1 to 50")
need(squares <= 40000 and total <= 30000, "the sums of n*n and k are limited")

need(AT == len(DATA), "extra lines at the end")
