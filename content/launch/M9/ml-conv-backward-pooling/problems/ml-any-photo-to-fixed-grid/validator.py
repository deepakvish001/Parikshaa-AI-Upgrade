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
total = after = 0
for _ in range(t):
    C, H, W, a, b = ints(5, 1, 25000)
    need(max(H, W, a, b) <= 500, "sizes are at most 500")
    total += C * H * W
    after += C * a * b
    need(total <= 25000 and after <= 25000, "at most 25000 numbers in the photos and in the grids")
    for _ in range(C * H):
        ints(W, -999, 999)
    for _ in range(C * a):
        ints(b, -999, 999)

need(AT == len(DATA), "extra lines at the end")
