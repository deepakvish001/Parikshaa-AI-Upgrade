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
    need(len(head) == 3, "n, k and tau")
    n, k, tau = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 10000 and 1 <= k <= 20000 and 0.1 <= tau <= 100, "n, k or tau is out of range")
    total += n * k
    need(total <= 40000, "the sum of n k is at most 40000")
    for _ in range(2 * n):
        row = line().split()
        need(len(row) == k and all(-1000 <= float(x) <= 1000 for x in row), "k values from -1000 to 1000")

need(AT == len(DATA), "extra lines at the end")
