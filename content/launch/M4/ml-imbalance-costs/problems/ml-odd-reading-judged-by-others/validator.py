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


def det(a):
    a = [r[:] for r in a]
    last, sign = 1, 1
    for c in range(len(a)):
        p = next((r for r in range(c, len(a)) if a[r][c]), None)
        if p is None:
            return 0
        if p != c:
            a[c], a[p], sign = a[p], a[c], -sign
        for r in range(c + 1, len(a)):
            for j in range(c + 1, len(a)):
                a[r][j] = (a[r][j] * a[c][c] - a[r][c] * a[c][j]) // last
        last = a[c][c]
    return sign * last


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, d, ridge = ints(3, 0, 30000)
    need(n >= 3 and 1 <= d <= 6 and ridge <= 100, "sizes")
    total += n
    rows = [ints(d, -30, 30) for _ in range(n)]
    if ridge == 0:
        need(n <= 60, "ridge 0 only with n up to 60")
        for i in range(n):
            o = rows[:i] + rows[i + 1:]
            s = [sum(r[j] for r in o) for j in range(d)]
            need(det([[(n - 1) * sum(r[a] * r[b] for r in o) - s[a] * s[b] for b in range(d)] for a in range(d)]) != 0, "with ridge 0 the others need a covariance that can be inverted")
need(total <= 30000, "the sum of n is at most 30000")

need(AT == len(DATA), "extra lines at the end")
