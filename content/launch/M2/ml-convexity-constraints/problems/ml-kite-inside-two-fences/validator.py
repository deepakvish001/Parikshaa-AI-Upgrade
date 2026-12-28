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
small = large = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n0, d, copies and r")
    n0, d, copies, r = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(n0 >= 1 and 1 <= d <= 1000 and copies >= 1 and 0 <= r <= 10000, "a size or r is out of range")
    small += n0 * d
    large += n0 * d * copies
    need(small <= 20000 and large <= 6000000, "the case sizes add up to too much")
    rows = []
    for k in range(4 + n0):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(abs(v) <= (1 if k == 3 else 1000) for v in row), "d numbers in range")
        rows.append(row)
    need(all(a <= b for a, b in zip(rows[0], rows[1])), "lo is at most hi")

need(AT == len(DATA), "extra lines at the end")
