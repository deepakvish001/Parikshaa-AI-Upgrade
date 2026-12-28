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


from fractions import Fraction
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n, k = ints(2, 1, 20000)
    need(n >= 4 and k <= 5, "n or K out of range")
    total += n * (k + 2)
    rows = [ints(k + 2, 0, 10000) for _ in range(n)]
    need(all(r[0] <= 1 for r in rows), "new_page is 0 or 1")
    a = [[Fraction(0)] * k for _ in range(k)]
    for g in (0, 1):
        part = [r[2:] for r in rows if r[0] == g]
        need(len(part) >= 2, "each group has at least 2 customers")
        s = [sum(r[i] for r in part) for i in range(k)]
        for i in range(k):
            for j in range(k):
                a[i][j] += Fraction(len(part) * sum(r[i] * r[j] for r in part) - s[i] * s[j], len(part))
    used = [i for i in range(k) if a[i][i] != 0]
    a = [[a[i][j] / a[i][i] for j in used] for i in used]
    for c in range(len(a)):
        need(a[c][c] > Fraction(1, 10000), "an old number can be built from the others")
        for r in range(c + 1, len(a)):
            f = a[r][c] / a[c][c]
            a[r] = [v - f * w for v, w in zip(a[r], a[c])]
need(total <= 120000, "the sum of n times (K + 2) is at most 120000")

need(AT == len(DATA), "extra lines at the end")
