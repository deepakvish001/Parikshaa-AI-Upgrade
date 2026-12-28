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
films = places = 0
for _ in range(t):
    n, m, k = ints(3, 1, 20000)
    need(m <= 10000 and k <= 10 and k <= n, "m is at most 10000, k at most 10 and at most n")
    films += n
    places += m * k
    need(sum(ints(n, 0, 100000)) >= 1, "at least one view")
    for _ in range(m):
        need(len(set(ints(k, 0, n - 1))) == k, "the films of a shelf are different")
    ints(m, 0, n - 1)
need(films <= 20000 and places <= 100000, "the sums over all cases are too large")

need(AT == len(DATA), "extra lines at the end")
