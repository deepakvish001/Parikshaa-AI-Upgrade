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
size = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 6, "V start end width limit alpha")
    V, start, end, width, limit = (int(x) for x in head[:5])
    need(2 <= V <= 300 and 0 <= start < V and 0 <= end < V and start != end, "V, start and end")
    need(1 <= width <= 30 and 1 <= limit <= 60 and 0 <= float(head[5]) <= 2, "width, limit and alpha")
    size += V * V
    for _ in range(V):
        ints(V, -5000, 0)
need(size <= 90000, "the sum of V * V is at most 90000")

need(AT == len(DATA), "extra lines at the end")
