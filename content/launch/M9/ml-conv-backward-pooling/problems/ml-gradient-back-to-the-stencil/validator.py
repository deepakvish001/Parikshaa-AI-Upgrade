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
sums = [0, 0, 0]
for _ in range(t):
    N, C, H, W = ints(4, 1, 30000)
    O, kh, kw, s, p = ints(5, 0, 8000)
    need(O >= 1 and 1 <= min(kh, kw, s) and max(kh, kw, s) <= 15 and p <= 7, "kernel, step and padding")
    need(kh <= H + 2 * p and kw <= W + 2 * p, "the kernel fits")
    ho, wo = (H + 2 * p - kh) // s + 1, (W + 2 * p - kw) // s + 1
    for at, size in enumerate((N * C * H * W, O * C * kh * kw, N * O * ho * wo)):
        sums[at] += size
    need(sums[0] <= 30000 and sums[1] <= 8000 and sums[2] <= 80000, "the sums of the sizes")
    for lines, wide in ((N * C * H, W), (O * C * kh, kw), (N * O * ho, wo)):
        for _ in range(lines):
            ints(wide, -99, 99)

need(AT == len(DATA), "extra lines at the end")
