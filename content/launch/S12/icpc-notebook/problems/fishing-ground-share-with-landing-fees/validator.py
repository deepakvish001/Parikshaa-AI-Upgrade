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


W, H, n = ints(3, 1, 1000)
need(n <= 300, "too many harbours")
seen = set()
for _ in range(n):
    x, y, f, own = ints(4, 0, 10**6)
    need(x <= W and y <= H, "harbour outside")
    need(own <= 1, "own is 0 or 1")
    need((x, y) not in seen, "two harbours at one point")
    seen.add((x, y))

need(AT == len(DATA), "extra lines at the end")
