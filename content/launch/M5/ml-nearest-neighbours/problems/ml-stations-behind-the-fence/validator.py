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
stations = phones = 0
for _ in range(t):
    n, m, d, k = ints(4, 1, 20000)
    need(m <= 1000 and d <= 3 and k <= min(n, 10), "m, d or k is out of range")
    stations += n
    phones += m
    places = set()
    for _ in range(n):
        places.add(tuple(ints(d, 0, 10000)))
    need(n * m <= 200000 or len(places) == n, "in a large case all stations are at different places")
    for _ in range(m):
        ints(d, 0, 10000)
need(stations <= 20000 and phones <= 1000, "the sum of n is at most 20000 and the sum of m at most 1000")

need(AT == len(DATA), "extra lines at the end")
