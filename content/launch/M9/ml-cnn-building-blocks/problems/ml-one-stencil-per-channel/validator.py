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
inside = made = 0


def tenths(count):
    parts = line().split()
    need(len(parts) == count and all(-10 <= float(v) <= 10 for v in parts), "weights and biases from -10 to 10")
    need(all(len(v.partition(".")[2]) <= 1 for v in parts), "at most 1 decimal")


for _ in range(t):
    N, C, H, W, O, kh, kw, s, p = ints(9, 0, 128)
    need(min(N, C, H, W, O, kh, kw, s) >= 1, "every size is at least 1")
    need(max(N, H, W) <= 64 and max(kh, kw) <= 7 and s <= 4 and p <= 3, "sizes in their limits")
    need(H + 2 * p >= kh and W + 2 * p >= kw, "the stencils fit")
    inside += N * C * H * W
    made += N * O * ((H + 2 * p - kh) // s + 1) * ((W + 2 * p - kw) // s + 1)
    for _ in range(N * C * H):
        ints(W, 0, 255)
    for _ in range(C * kh):
        tenths(kw)
    for _ in range(O):
        tenths(C)
    tenths(O)
need(inside <= 150000, "the sum of N * C * H * W is at most 150000")
need(made <= 80000, "the sum of N * O * A * B is at most 80000")

need(AT == len(DATA), "extra lines at the end")
