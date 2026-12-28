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
    n = ints(1, 1, 200)[0]
    total += n * n
    need(total <= 40000, "the sum of n * n is at most 40000")
    S = [ints(n, -9999, 9999) for _ in range(n)]
    ints(n, -9999, 9999)
    need(all(S[i][j] == S[j][i] for i in range(n) for j in range(i)), "S equals its transpose")
    big = max(abs(v) for r in S for v in r)
    M = [[float(v) for v in r] for r in S]
    for k in range(n):
        p = M[k][k]
        if p <= 1e-12 * big:
            break
        need(p >= 1e-5 * big, "no diagonal number near the line")
        for i in range(k + 1, n):
            f = M[i][k] / p
            if f:
                M[i] = [v - f * w for v, w in zip(M[i], M[k])]

need(AT == len(DATA), "extra lines at the end")
