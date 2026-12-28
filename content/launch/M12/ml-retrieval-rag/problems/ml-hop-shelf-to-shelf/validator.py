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
total = linked = 0
for _ in range(t):
    n, d, h, q, k, ef, start = ints(7, 0, 3000)
    need(n >= 1 and 1 <= d <= 8 and 1 <= h <= 5 and 1 <= q <= 40, "sizes")
    need(1 <= k <= ef <= 60 and start < n, "k, ef and start")
    total += n
    for _ in range(n):
        ints(d, -1000, 1000)
    for _ in range(h):
        row = [int(x) for x in line().split()]
        need(len(row) >= 1 and 0 <= row[0] <= 20000 and len(row) == 1 + 2 * row[0], "e and then two ids for each link")
        linked += row[0]
        pairs = set()
        for a, b in zip(row[1::2], row[2::2]):
            need(0 <= a < n and 0 <= b < n and a != b, "a link joins two different notes")
            pairs.add((min(a, b), max(a, b)))
        need(len(pairs) == row[0], "no link twice on a floor")
    for _ in range(q):
        ints(d, -1000, 1000)
need(total <= 4000 and linked <= 40000, "the sums of n and of e")

need(AT == len(DATA), "extra lines at the end")
