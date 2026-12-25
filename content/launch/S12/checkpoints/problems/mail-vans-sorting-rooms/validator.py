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


n, m, S, D, T = ints(5, 0, 10**6)
need(1 <= n <= 20000 and m <= 15000 and 1 <= S <= n and 1 <= D <= n, "sizes")
for _ in range(n):
    s, o, c = ints(3, 0, 10**5)
    need(o < c <= 1440, "room hours")
total = 0
for _ in range(m):
    k, f, p, r = ints(4, 0, 10**6)
    need(k >= 2 and p >= 1 and r >= 1, "van")
    total += k
    need(total <= 40000, "total stops")
    ints(k, 1, n)
    ints(k - 1, 1, 10**6)

need(AT == len(DATA), "extra lines at the end")
