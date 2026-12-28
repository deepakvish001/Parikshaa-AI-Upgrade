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


t = ints(1, 1, 12)[0]
total = 0
for _ in range(t):
    seed, kind, n, k, r = ints(5, 0, 10 ** 9)
    need(kind <= 2 and 40 <= n <= 800 and 3 <= k <= 5 and n >= 13 * k and 3 <= r <= 30, "sizes within the limits")
    total += n
    kinds = ints(n, -1, k - 1)
    need(all(kinds.count(c) == r for c in range(k)), "r readable junctions of each kind")
    m = ints(1, 1, 3200)[0]
    need(m == 4 * n, "four tracks for each junction")
    ends = ints(2 * m, 0, n - 1)
    pairs = set()
    for a, b in zip(ends[::2], ends[1::2]):
        need(a != b and (min(a, b), max(a, b)) not in pairs, "tracks are different and join two junctions")
        pairs.add((min(a, b), max(a, b)))
need(total <= 2000, "the sum of n is at most 2000")

need(AT == len(DATA), "extra lines at the end")
