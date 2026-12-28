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
came = went = 0


def rows(lines, count):
    for _ in range(lines):
        row = line().split()
        need(len(row) == count, "the count of weights in a row")
        for v in row:
            need(-2 <= float(v) <= 2 and len(v.partition(".")[2]) <= 1, "a weight out of range or with too many decimals")


for _ in range(t):
    N, C, H, W, M, O, s = ints(7, 1, 100)
    need(N <= 8 and max(C, M, O) <= 64 and s <= 3, "sizes")
    came += N * C * H * W
    went += N * O * ((H - 1) // s + 1) * ((W - 1) // s + 1)
    for _ in range(N * C * H):
        ints(W, -9, 9)
    rows(M, C)
    rows(M, 9 * M)
    rows(O, M)
    if s != 1 or O != C:
        rows(O, C)
need(came <= 60000 and went <= 60000, "the sums over all cases")

need(AT == len(DATA), "extra lines at the end")
