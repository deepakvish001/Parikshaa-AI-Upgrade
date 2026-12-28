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


def table(rows, cols):
    for _ in range(rows):
        row = line().split()
        need(len(row) == cols and all(-10 <= float(v) <= 10 for v in row), "%d numbers from -10 to 10" % cols)


t = ints(1, 1, 40)[0]
for _ in range(t):
    B, H, W, C, p, percent, d = ints(7, 0, 99)
    need(1 <= B <= 8 and 1 <= H <= 96 and 1 <= W <= 96 and 1 <= C <= 3 and 1 <= p <= 16 and 1 <= d <= 16, "sizes in range")
    need(H % p == 0 and W % p == 0, "p divides H and W")
    n, size = (H // p) * (W // p), p * p * C
    need(n <= 144 and 2 <= size <= 768, "N at most 144, D from 2 to 768")
    table(B * H, W * C)
    table(B, n)
    table(B * max(1, n * (100 - percent) // 100), d)
    table(1, d)
    table(n, d)
    table(n, n)
    table(d, size)

need(AT == len(DATA), "extra lines at the end")
