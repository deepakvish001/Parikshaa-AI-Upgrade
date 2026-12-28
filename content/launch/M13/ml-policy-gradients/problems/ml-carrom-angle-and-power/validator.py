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
    need(len(head) == 4, "n, d, low and high")
    n, d, low, high = int(head[0]), int(head[1]), float(head[2]), float(head[3])
    need(1 <= n <= 8000 and 1 <= d <= 6 and -5 <= low < high <= 2, "n, d, low or high out of range")
    total += n * d
    half = [float(x) for x in line().split()]
    need(len(half) == d and all(0.1 <= x <= 100 for x in half), "d numbers for half")
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == 3 * d, "3 times d numbers a shot")
        for j in range(d):
            need(abs(row[j]) <= 500 and abs(row[j] - row[d + j]) <= 10.000001 and abs(row[2 * d + j]) <= 20, "raw, mean or rho out of range")
need(total <= 24000, "the sum of n times d is at most 24000")

need(AT == len(DATA), "extra lines at the end")
