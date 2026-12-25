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


t = ints(1, 1, 500)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 3, "need n m V")
    n, m, V = map(int, head)
    need(1 <= n <= 300 and 1 <= m <= 300 and 0 <= V <= 10**11, "out of range")
    ints(n, 0, 10**6)
    ints(m, 0, 10**6)
    total += n * m
need(total <= 90000, "too many tiles")

need(AT == len(DATA), "extra lines at the end")
