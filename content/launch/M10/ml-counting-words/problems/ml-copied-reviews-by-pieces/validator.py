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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    n, k, m, p, least = ints(5, 1, 2147483647)
    need(n <= 200 and k <= 8 and m <= 128 and least <= m and p >= 257, "sizes in range")
    d = 2
    while d * d <= p:
        need(p % d != 0, "p is prime")
        d += 1
    ints(m, 1, p - 1)
    ints(m, 0, p - 1)
    for _ in range(n):
        s = line()
        need(len(s) > 0 and all(w and all("a" <= c <= "z" for c in w) for w in s.split(" ")), "small letters with single spaces")
        total += len(s)
need(total <= 400000, "at most 400000 characters")

need(AT == len(DATA), "extra lines at the end")
