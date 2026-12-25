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


W, H, a, b, k = ints(5, 1, 10**5)
need(a <= W and b <= H and k <= 16, "shed or tap count out of range")
seen = set()
for _ in range(k):
    x, y = ints(2, 1, 10**5)
    need(x <= W and y <= H, "tap outside the plot")
    seen.add((x, y))
need(len(seen) == k, "taps must be in different cells")

need(AT == len(DATA), "extra lines at the end")
