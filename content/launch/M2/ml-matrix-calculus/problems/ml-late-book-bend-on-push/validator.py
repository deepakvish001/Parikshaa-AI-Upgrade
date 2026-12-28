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
    need(len(head) == 5, "a case starts with five numbers")
    n, d, k, seed = int(head[0]), int(head[1]), int(head[2]), int(head[4])
    need(1 <= n <= 12000 and 1 <= d <= 12000 and 1 <= k <= 10 and 0 <= seed <= 1000000, "a size is out of range")
    need(0 <= float(head[3]) <= 10, "lam is from 0 to 10")
    total += n * d
    need(total <= 7200000, "the sum of n * d is at most 7200000")
    if seed:
        continue
    need(all(v in (-1, 1) for v in ints(n, -1, 1)), "a label is -1 or 1")
    need(sum(ints(n, 0, 1000)) >= 1, "one count is above 0")
    row = [float(v) for v in line().split()]
    need(len(row) == d and all(-50 <= v <= 50 for v in row), "w has d numbers from -50 to 50")
    for _ in range(n + k):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(-100 <= v <= 100 for v in row), "a row has a wrong length or a value out of range")

need(AT == len(DATA), "extra lines at the end")
