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
pixels = weights = 0


def tenths(count):
    row = line().split()
    need(len(row) == count and all(-10 <= float(v) <= 10 for v in row), "weights and biases from -10 to 10")
    need(all(len(v.partition(".")[2]) <= 1 for v in row), "at most 1 decimal")


for _ in range(t):
    N, C, H, W, O, kh, kw, s, p = ints(9, 0, 64)
    need(min(N, C, H, W, O) >= 1, "every size is at least 1")
    need(1 <= kh <= 7 and 1 <= kw <= 7 and 1 <= s <= 7 and p <= 6, "kernel, stride and pad in their limits")
    need(H + 2 * p >= kh and W + 2 * p >= kw, "the kernels fit")
    pixels += N * C * H * W
    weights += O * C * kh * kw
    for _ in range(N * C * H):
        ints(W, 0, 255)
    for _ in range(O * C * kh):
        tenths(kw)
    tenths(O)
need(pixels <= 210000, "the sum of N * C * H * W is at most 210000")
need(weights <= 20000, "the sum of O * C * kh * kw is at most 20000")

need(AT == len(DATA), "extra lines at the end")
