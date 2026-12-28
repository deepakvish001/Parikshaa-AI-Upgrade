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


def weights(count):
    parts = line().split()
    need(len(parts) == count and all(-1000 <= float(v) <= 1000 for v in parts), "weights and biases from -1000 to 1000")
    need(all(len(v.partition(".")[2]) <= 2 for v in parts), "at most 2 decimals")


for _ in range(t):
    N, C, H, W, r = ints(5, 1, 256)
    need(max(N, H, W) <= 64 and r <= 32, "sizes in their limits")
    total += N * C * H * W
    for _ in range(N * C * H):
        ints(W, -255, 255)
    for _ in range(r):
        weights(C)
    weights(r)
    for _ in range(C):
        weights(r)
    weights(C)
need(total <= 60000, "the sum of N * C * H * W is at most 60000")

need(AT == len(DATA), "extra lines at the end")
