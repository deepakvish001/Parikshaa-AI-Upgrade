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
work = turns = 0
for _ in range(t):
    n, v, d, plate, group, warm, half, patience, epochs, k = ints(10, 1, 15000)
    need(n <= 400 and v <= 400 and d <= 5 and plate <= n, "a size is out of range")
    need(max(group, warm, half, patience) <= 1000 and k <= 5000, "group, warm, half, patience or k out of range")
    work += epochs * -(-n // plate)
    turns += k
    head = [float(x) for x in line().split()]
    need(len(head) == 3 and 0.001 <= head[0] <= 0.5 and 0.01 <= head[1] <= 100 and 0 <= head[2] <= 1, "rate, clip, gain")
    row = line().split()
    need(len(row) == d and all(-20 <= float(x) <= 20 for x in row), "d starting weights")
    ints(k, 0, 15000)
    for _ in range(n + v):
        row = [float(x) for x in line().split()]
        need(len(row) == d + 1 and all(-2 <= x <= 2 for x in row[:-1]) and -20 <= row[-1] <= 20, "a row and its y")
need(work <= 15000 and turns <= 5000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
