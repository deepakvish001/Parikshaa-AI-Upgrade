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
big = small = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 6 and all(x.isdigit() for x in row[:5]), "H W C H2 W2 way")
    H, W, C, H2, W2 = [int(x) for x in row[:5]]
    need(all(1 <= x <= 300 for x in (H, W, H2, W2)), "a side is 1 to 300")
    need(C in (1, 3), "C is 1 or 3")
    need(row[5] in ("near", "blend"), "way is near or blend")
    big += H * W * C
    small += H2 * W2 * C
    for _ in range(H):
        ints(W * C, 0, 255)
need(big <= 60000 and small <= 60000, "at most 60000 numbers in and out")

need(AT == len(DATA), "extra lines at the end")
