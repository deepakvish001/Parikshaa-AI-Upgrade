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
    need(len(head) == 4, "n, k, heat and mix")
    n, k, heat, mix = int(head[0]), int(head[1]), float(head[2]), float(head[3])
    need(1 <= n <= 5000 and 2 <= k <= 50 and 1 <= heat <= 20 and 0 <= mix <= 1, "a number is out of range")
    total += n * k
    ints(n, 0, k - 1)
    for _ in range(n):
        row = line().split()
        need(len(row) == k and all(-1000 <= float(x) <= 1000 for x in row), "k logits")
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == k and all(0 <= x <= 1 for x in row) and abs(sum(row) - 1) < 1e-9, "k chances with the sum 1")
need(total <= 30000, "the sum of n * k is at most 30000")

need(AT == len(DATA), "extra lines at the end")
