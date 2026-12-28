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
codes = stamps = 0


def table(count, size, top, exact):
    for _ in range(count):
        row = [float(v) for v in line().split()]
        need(len(row) == size and all(-top <= v <= top for v in row), "a row has a wrong length or a number out of range")
        need(not exact or all(v * 8 == int(v * 8) for v in row), "a number is not a multiple of 0.125")


for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n, m, k and gamma")
    n, m, k = int(head[0]), int(head[1]), int(head[2])
    need(1 <= n <= 5000 and 1 <= m <= 1000 and 1 <= k <= 16 and 0 <= float(head[3]) <= 4, "a size is out of range")
    codes += n * k
    stamps += m * k
    table(n, k, 20, True)
    table(m, k, 20, True)
    table(n, k, 10, False)
need(codes <= 20000 and stamps <= 4000, "too many numbers in all")

need(AT == len(DATA), "extra lines at the end")
