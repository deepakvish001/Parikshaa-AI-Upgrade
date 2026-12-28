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
old = new = 0


def tenths(count):
    row = line().split()
    need(len(row) == count and all(-10 <= float(v) <= 10 for v in row), "weights and biases from -10 to 10")
    need(all(len(v.partition(".")[2]) <= 1 for v in row), "at most 1 decimal")


for _ in range(t):
    N, C, H, W, O = ints(5, 1, 200)
    need(max(N, C, O) <= 64, "N, C and O are at most 64")
    old += N * C * H * W
    new += N * O * H * W
    for _ in range(N * C * H):
        ints(W, 0, 255)
    for _ in range(O):
        tenths(C)
    tenths(O)
need(old <= 200000, "the sum of N * C * H * W is at most 200000")
need(new <= 60000, "the sum of N * O * H * W is at most 60000")

need(AT == len(DATA), "extra lines at the end")
