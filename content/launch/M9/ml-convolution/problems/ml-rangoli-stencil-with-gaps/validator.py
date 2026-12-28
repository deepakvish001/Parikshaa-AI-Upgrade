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
    H, W, kh, kw, sh, sw, ph, pw, dh, dw, fill = ints(11, -99, 300)
    need(H >= 1 and W >= 1, "H and W from 1 to 300")
    need(1 <= kh <= 40 and 1 <= kw <= 40, "kh and kw from 1 to 40")
    need(all(1 <= v <= 20 for v in (sh, sw, dh, dw)), "stride and dilation from 1 to 20")
    need(0 <= ph <= 20 and 0 <= pw <= 20, "pad from 0 to 20")
    need(fill <= 99, "fill from -99 to 99")
    need(H + 2 * ph > dh * (kh - 1) and W + 2 * pw > dw * (kw - 1), "the stencil fits")
    total += H * W
    for _ in range(H):
        ints(W, -99, 99)
    for _ in range(kh):
        ints(kw, -9, 9)
need(total <= 90000, "the sum of H * W is at most 90000")

need(AT == len(DATA), "extra lines at the end")
