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
    C, H, W = ints(3, 1, 25000)
    kh, kw, sh, sw, ph, pw = ints(6, 0, 40)
    need(min(kh, kw, sh, sw) >= 1 and ph < kh and pw < kw, "window, step and border")
    need(kh <= H + 2 * ph and kw <= W + 2 * pw, "the window fits")
    ho, wo = (H + 2 * ph - kh) // sh + 1, (W + 2 * pw - kw) // sw + 1
    total += C * H * W
    after += C * ho * wo
    need(total <= 25000 and after <= 25000, "at most 25000 numbers in the maps and in the results")
    for _ in range(C * H):
        ints(W, -999, 999)
    for _ in range(C * ho):
        ints(wo, -999, 999)

need(AT == len(DATA), "extra lines at the end")
