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


n, W = ints(2, 1, 8 * 10**8)
need(n <= 800, "n is at most 800")
seen = set()
gold = 0
for _ in range(n):
    x, y, v = ints(3, -500, 10**6)
    need(x <= 500 and y <= 500 and v >= 1, "a number is out of its range")
    need((x, y) not in seen, "two chests are at the same point")
    seen.add((x, y))
    gold += v
need(W <= gold, "W is more than all the gold")

need(AT == len(DATA), "extra lines at the end")
