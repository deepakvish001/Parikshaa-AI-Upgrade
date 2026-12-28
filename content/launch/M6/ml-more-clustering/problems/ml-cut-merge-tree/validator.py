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


def number(x):
    need(x.replace(".", "", 1).isdigit() and len(x.partition(".")[2]) <= 2 and float(x) <= 1000000, "a height has at most 2 decimals and is from 0 to 1000000")
    return float(x)


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split(" ")
    need(len(head) == 3 and head[0].isdigit() and head[2].isdigit(), "n, line and k")
    n, k = int(head[0]), int(head[2])
    number(head[1])
    need(1 <= n <= 30000 and 1 <= k <= n, "n or k is out of range")
    total += n
    used = [False] * (2 * n)
    before = 0.0
    for i in range(n - 1):
        row = line().split(" ")
        need(len(row) == 3 and row[0].isdigit() and row[1].isdigit(), "left, right and height")
        a, b, h = int(row[0]), int(row[1]), number(row[2])
        need(a != b and max(a, b) < n + i and not used[a] and not used[b], "a join takes two groups that are there")
        used[a] = used[b] = True
        need(h >= before, "the heights never fall")
        before = h
need(total <= 30000, "the sum of n is at most 30000")

need(AT == len(DATA), "extra lines at the end")
