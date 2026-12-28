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
small = large = weights = 0
for _ in range(t):
    C, B, H, W, kh, kw = ints(6, 1, 40000)
    sh, sw, ph, pw, HB, WB = ints(6, 0, 40000)
    need(kh <= 32 and kw <= 32, "the stencil is at most 32 by 32")
    need(1 <= sh <= 32 and 1 <= sw <= 32, "steps are from 1 to 32")
    need(ph < kh and pw < kw and HB >= 1 and WB >= 1, "padding is below the stencil's size and the photo is not empty")
    small += C * H * W
    large += B * HB * WB
    weights += C * B * kh * kw
    need(max(small, large, weights) <= 40000, "at most 40000 numbers of each kind")
    for _ in range(C * H):
        ints(W, -99, 99)
    for _ in range(C * B * kh):
        ints(kw, -99, 99)

need(AT == len(DATA), "extra lines at the end")
