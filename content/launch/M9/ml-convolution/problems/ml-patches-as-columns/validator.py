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


t = ints(1, 1, 40)[0]
total = cells = 0
for _ in range(t):
    N, C, H, W, M, kh, kw, stride, pad, q = ints(10, 0, 60)
    need(1 <= N <= 16 and 1 <= C <= 16 and 1 <= M <= 40 and H >= 1 and W >= 1, "the shapes are in their limits")
    need(1 <= kh <= 9 and 1 <= kw <= 9 and 1 <= stride <= 5 and pad <= 8 and 1 <= q <= 5, "the layer is in its limits")
    need(kh <= H + 2 * pad and kw <= W + 2 * pad, "the window fits into the padded photo")
    ints(N * C * H * W, -99, 99)
    ints(M * C * kh * kw, -99, 99)
    ints(M, -99, 99)
    places = N * ((H + 2 * pad - kh) // stride + 1) * ((W + 2 * pad - kw) // stride + 1)
    ints(q, 0, places - 1)
    total += N * C * H * W + M * C * kh * kw + M
    cells += C * kh * kw * places
need(total <= 100000 and cells <= 1300000, "the input and cols are not too large")

need(AT == len(DATA), "extra lines at the end")
