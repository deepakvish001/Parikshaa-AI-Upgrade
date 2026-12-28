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


def floats(k, lo, hi):
    row = [float(v) for v in line().split()]
    need(len(row) == k and all(lo <= v <= hi for v in row), "a row of the right length and range")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5 and head[4] in ("tanh", "softplus"), "n d h lam bend")
    n, d, h = map(int, head[:3])
    need(1 <= n <= 2000 and 1 <= d <= 40 and 1 <= h <= 64 and 0 < float(head[3]) <= 100, "sizes in range")
    total += n * d
    for _ in range(2 * n):
        floats(d, -1000, 1000)
    floats(n, 0, 1)
    for _ in range(d):
        floats(h, -10, 10)
    floats(h, -10, 10)
    floats(h, -10, 10)
need(total <= 48000, "the sum of n * d is at most 48000")

need(AT == len(DATA), "extra lines at the end")
