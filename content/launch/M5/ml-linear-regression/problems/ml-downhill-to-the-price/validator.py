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
total = walked = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4 and all(v.isdigit() for v in head[:3]), "n, d, steps and rate")
    n, d, steps, rate = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= n <= 10000 and 1 <= d <= 8 and 1 <= steps <= 1000 and 0 < rate <= 1, "sizes and rate in range")
    total += n * (d + 1)
    walked += steps
    size = 0.0
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d + 1 and all(abs(v) <= 5 for v in row[:-1]) and abs(row[-1]) <= 100, "d clues and a price")
        size += sum(v * v for v in row[:-1])
    need(rate * (1 + size / n) <= 1.000001, "the rate is small enough that the loss never grows")
need(total <= 100000 and walked <= 3000, "the sum of n(d + 1) is at most 100000 and of steps at most 3000")

need(AT == len(DATA), "extra lines at the end")
