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


n, m, s, need_ = ints(4, 0, 60000)
need(1 <= n <= 30000 and 1 <= need_ <= s <= n, "sizes are out of range")
shops = ints(s, 1, n)
need(len(set(shops)) == s, "shop towns must differ")
for _ in range(m):
    u, v, w = ints(3, 0, (1 << 20) - 1)
    need(1 <= u <= n and 1 <= v <= n, "a road end is not a town")

need(AT == len(DATA), "extra lines at the end")
