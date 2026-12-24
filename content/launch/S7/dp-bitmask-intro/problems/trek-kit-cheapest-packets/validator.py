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


k, m = ints(2, 1, 100)
need(k <= 16, "k is at most 16")
for _ in range(m):
    v = [int(x) for x in line().split()]
    need(len(v) >= 3, "a packet needs a price, a count and kinds")
    need(1 <= v[0] <= 10**6, "price out of range")
    need(1 <= v[1] <= k and len(v) == v[1] + 2, "wrong number of kinds")
    need(len(set(v[2:])) == v[1] and all(1 <= x <= k for x in v[2:]), "bad kinds")

need(AT == len(DATA), "extra lines at the end")
