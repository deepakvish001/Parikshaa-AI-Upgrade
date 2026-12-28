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
left, right = 0, 0
for _ in range(t):
    head = line().split()
    need(len(head) == 6, "n m H s p eps")
    n, m, H, s, p = (int(x) for x in head[:5])
    need(1 <= n <= 400 and 1 <= m <= 400 and 1 <= H <= 8 and 1 <= s <= 8 and 1 <= p <= 4, "a shape is out of range")
    need(0.001 <= float(head[5]) <= 1, "eps from 0.001 to 1")
    left += n
    right += m
    g = line().split()
    need(len(g) == H and all(0 <= float(x) <= 1000 for x in g), "H scales from 0 to 1000")
    for rows, cols in ((n, H * s), (m, H * s), (m, H * p)):
        for _ in range(rows):
            row = line().split()
            need(len(row) == cols and all(-100 <= float(x) <= 100 for x in row), "a row of numbers from -100 to 100")
need(left <= 400 and right <= 400, "the sums of n and m are at most 400")

need(AT == len(DATA), "extra lines at the end")
