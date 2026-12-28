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
    head = line().split()
    need(len(head) == 8, "a case starts with 8 numbers")
    n, d, a, epochs, size = (int(v) for v in head[:5])
    lr, clip, limit = (float(v) for v in head[5:])
    need(n >= 1 and 1 <= d <= 8 and 2 <= a <= 6 and 1 <= epochs <= 15 and 1 <= size <= 5000, "a size is out of range")
    need(0 < lr <= 2 and 0.05 <= clip <= 0.9 and 0 < limit <= 10, "lr, clip or limit is out of range")
    total += n
    for _ in range(n):
        row = line().split()
        need(len(row) == 3 + d and 0 <= int(row[0]) < a, "a turn has a wrong length or move")
        need(-20 <= float(row[1]) <= 0 and abs(float(row[2])) <= 5 and all(abs(float(v)) <= 2 for v in row[3:]), "a number of a turn is out of range")
    for _ in range(d):
        row = line().split()
        need(len(row) == a and all(abs(float(v)) <= 5 for v in row), "a row of theta is wrong")
need(total <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")
