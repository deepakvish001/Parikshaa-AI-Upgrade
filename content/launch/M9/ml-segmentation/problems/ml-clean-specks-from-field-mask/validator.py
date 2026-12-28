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
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 8 and all(x.isdigit() for x in head[:7]), "seven whole numbers and the steps")
    H, W, h, w, a, b, edge = map(int, head[:7])
    need(1 <= H <= 1000 and 1 <= W <= 1000, "the mask sides are 1 to 1000")
    need(1 <= h <= 15 and 1 <= w <= 15, "the element sides are 1 to 15")
    need(a < h and b < w and edge <= 1, "the anchor is in the element and edge is 0 or 1")
    need(1 <= len(head[7]) <= 4 and set(head[7]) <= set("ED"), "steps has 1 to 4 letters E and D")
    total += H * W
    for _ in range(H):
        row = line()
        need(len(row) == W and set(row) <= set("01"), "a mask row has W letters 0 or 1")
    ones = 0
    for _ in range(h):
        row = line()
        need(len(row) == w and set(row) <= set("01"), "an element row has w letters 0 or 1")
        ones += row.count("1")
    need(ones >= 1, "the element has a 1")
need(total <= 400000, "the sum of H * W is at most 400000")

need(AT == len(DATA), "extra lines at the end")
