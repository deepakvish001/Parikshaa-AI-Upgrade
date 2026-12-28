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


def nums(m):
    row = [float(z) for z in line().split()]
    need(len(row) == m and all(abs(z) <= 10 for z in row), "%d numbers up to 10" % m)


for _ in range(t):
    head = line().split()
    need(len(head) == 4, "four numbers start a case")
    d, h, k = map(int, head[:3])
    need(1 <= d <= 8 and 1 <= h <= 8 and 1 <= k <= 200 and 0.01 <= float(head[3]) <= 0.9, "a size or the rate is out of range")
    for _ in range(d):
        nums(h)
    nums(h)
    nums(1)
    for _ in range(k):
        event = line().split()
        need(len(event) == 2 and event[0] in ("L", "S"), "an event is L or S and n")
        n = int(event[1])
        need(1 <= n <= 5000, "n out of range")
        total += n
        for _ in range(n):
            nums(d)
need(total <= 12000, "at most 12000 clips")

need(AT == len(DATA), "extra lines at the end")
