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


n, w, d, c, h = ints(5, 1)
m = w * d
need(n <= 150000 and w <= 20000 and m <= 40000, "n, w or m is too large")
need(c <= 5000 and c * h <= 50000, "c or k is too large")
ints(n, 0, 10**6)
for _ in range(w):
    l, r, v = ints(3)
    need(1 <= l <= r <= n, "1 <= l <= r <= n does not hold")
    need(abs(v) <= 10**6, "v is out of range")
for _ in range(c):
    p, s, e = ints(3, 1)
    need(p + h - 1 <= n and s <= e <= m, "p, s or e is out of range")

need(AT == len(DATA), "extra lines at the end")
