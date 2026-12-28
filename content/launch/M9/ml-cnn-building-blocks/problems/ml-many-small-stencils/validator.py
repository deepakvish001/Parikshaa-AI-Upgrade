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
photos = work = 0


def tenths(count, low, high):
    row = line().split()
    need(len(row) == count, "the count of numbers in a row")
    for v in row:
        need(low <= float(v) <= high and len(v.partition(".")[2]) <= 1, "a number out of range or with too many decimals")


for _ in range(t):
    C, H, W, n = ints(4, 1, 200)
    need(C <= 16 and min(H, W) >= 2 and n <= 4, "sizes")
    widths = ints(n, 1, 16)
    photos += C * H * W
    work += sum(widths) * H * W
    for _ in range(C * H):
        ints(W, 0, 9)
    for I, O in zip([C] + widths, widths):
        for _ in range(O):
            tenths(9 * I, -2, 2)
        tenths(O, -2, 2)
need(photos <= 80000 and work <= 600000, "the sums over all cases")

need(AT == len(DATA), "extra lines at the end")
