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


import numpy as np
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    kh, kw, H, W = ints(4, 1, 300)
    need(kh <= min(H, 101) and kw <= min(W, 101), "the kernel fits in the image and has at most 101 rows and columns")
    total += H * W
    K = [ints(kw, -99, 99) for _ in range(kh)]
    s = np.linalg.svd(np.array(K, dtype=float), compute_uv=False)
    need(len(s) < 2 or s[0] == 0 or s[1] <= 0.98 * s[0], "the closest pure kernel is unique")
    for _ in range(H):
        ints(W, 0, 255)
need(total <= 90000, "the sum of H * W is at most 90000")

need(AT == len(DATA), "extra lines at the end")
