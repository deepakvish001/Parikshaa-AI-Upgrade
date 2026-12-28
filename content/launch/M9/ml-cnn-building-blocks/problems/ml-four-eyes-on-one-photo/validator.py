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
scans = made = weights = 0
for _ in range(t):
    N, C, H, W, *outs = ints(8, 1, 64)
    need(max(outs) <= 32, "at most 32 output channels a branch")
    scans += N * C * H * W
    made += N * sum(outs) * H * W
    for _ in range(N * C * H):
        ints(W, -9, 9)
    for O, k in zip(outs, (1, 3, 5, 1)):
        weights += O * C * k * k
        for _ in range(O * C * k):
            ints(k, -9, 9)
    for _ in range(N * sum(outs) * H):
        ints(W, -9, 9)
need(scans <= 40000, "the sum of the scans' sizes is at most 40000")
need(made <= 60000 and weights <= 60000, "outputs and kernels at most 60000 numbers each")

need(AT == len(DATA), "extra lines at the end")
