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
    row = line().split()
    need(len(row) == 2, "k and a")
    k, a = int(row[0]), float(row[1])
    need(1 <= k <= 150 and 0.1 <= a <= 10, "k or a out of range")
    total += k * k
    for i in range(k):
        w = [float(x) for x in line().split()]
        need(len(w) == k and all(0 <= x <= 1000 and 2 * x == int(2 * x) for x in w), "k values, multiples of 0.5")
        need(w[i] == 0, "the diagonal is 0")
need(total <= 60000, "the sum of k * k is at most 60000")

need(AT == len(DATA), "extra lines at the end")
