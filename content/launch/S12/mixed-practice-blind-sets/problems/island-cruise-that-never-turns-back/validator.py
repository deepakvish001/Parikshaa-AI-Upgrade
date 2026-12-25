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


n, m, s, t, k = map(int, line().split())
need(2 <= n <= 30, "n")
need(0 <= m <= n * (n - 1) // 2, "m")
need(1 <= s <= n and 1 <= t <= n, "s and t")
need(0 <= k <= 10**18, "K")
seen = set()
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b, "a lane joins two different islands")
    need(frozenset((a, b)) not in seen, "lane given twice")
    seen.add(frozenset((a, b)))

need(AT == len(DATA), "extra lines at the end")
