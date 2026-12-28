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
total = asked = 0
for _ in range(t):
    n, L, q = ints(3, 1, 60000)
    need(L <= 12, "at most 12 layers")
    total += n
    asked += q
    size = n
    for _ in range(L):
        k, s, p, d = ints(4, 0, 60)
        need(1 <= k <= 15 and 1 <= s <= 4 and 1 <= d <= 8, "a layer's numbers are in their limits")
        room = size + 2 * p - d * (k - 1) - 1
        need(room >= 0, "every layer gives at least one cell")
        size = room // s + 1
    ints(q, 0, size - 1)
need(total <= 60000 and asked <= 60000, "the sums of n and q are at most 60000")

need(AT == len(DATA), "extra lines at the end")
