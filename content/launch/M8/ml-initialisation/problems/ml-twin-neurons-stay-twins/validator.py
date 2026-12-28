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


t = ints(1, 1, 30)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "N D H rate steps")
    n, d, h, rate, s = int(head[0]), int(head[1]), int(head[2]), float(head[3]), int(head[4])
    need(1 <= n <= 50 and 1 <= d <= 4 and 1 <= h <= 20000 and 0 <= s <= 3000 and 0 < rate <= h, "sizes in range")
    total += h
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == d + 1 and all(-1 <= x <= 1 for x in row[:d]) and -4 <= row[d] <= 4, "a row of data")
    starts = set()
    for _ in range(h):
        row = line().split()
        need(len(row) == d + 1 and all(-2 <= float(x) <= 2 for x in row) and "-0.00" not in row, "a neuron")
        starts.add(tuple(row))
    need(len(starts) <= 12, "at most 12 different starts")
need(total <= 20000, "the sum of H is at most 20000")

need(AT == len(DATA), "extra lines at the end")
