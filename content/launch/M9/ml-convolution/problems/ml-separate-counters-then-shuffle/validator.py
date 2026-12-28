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
total = 0


def floats(n):
    row = line().split()
    need(len(row) == n and all(-9 <= float(v) <= 9 for v in row), "the right count of numbers from -9 to 9")


for _ in range(t):
    N, C, H, W, L, pad = ints(6, 0, 48)
    need(1 <= N <= 4 and C >= 1 and 1 <= H <= 24 and 1 <= W <= 24 and 1 <= L <= 6 and pad <= 2, "the shapes are in their limits")
    ints(N * C * H * W, -9, 9)
    total += N * C * H * W
    for _ in range(L):
        M, g, kh, kw = ints(4, 1, 48)
        need(C % g == 0 and M % g == 0, "g divides both channel counts")
        need(kh <= 5 and kw <= 5, "a kernel is at most 5 by 5")
        H, W = H + 2 * pad - kh + 1, W + 2 * pad - kw + 1
        need(H >= 1 and W >= 1, "every output has at least one row and one column")
        floats(M * (C // g) * kh * kw)
        floats(M)
        total += M * (C // g) * kh * kw + M
        C = M
need(total <= 150000, "at most 150000 numbers")

need(AT == len(DATA), "extra lines at the end")
