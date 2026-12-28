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
for _ in range(t):
    H, n, m, c, e, g = ints(6, 1, 400)
    need(H <= 16 and e <= 20 and 2 <= g <= 10 and e < c <= e + 16, "H, e, g and c inside their limits")
    total += (H + 1) * n * m
    ints(n, 0, 1000000)
    ints(m, 0, 1000000)
    for rows, cols, top in ((H, 2 * c, 100), (H * n, m, 1000)):
        for _ in range(rows):
            got = [float(x) for x in line().split()]
            need(len(got) == cols and all(-top <= x <= top for x in got), "a row of numbers inside the limits")
need(total <= 40000, "the sum of (H + 1) * n * m is at most 40000")

need(AT == len(DATA), "extra lines at the end")
