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


c = ints(1, 1, 60)[0]
total = 0
for _ in range(c):
    head = line().split()
    need(len(head) == 4, "n, k, eps and alpha")
    n, k, eps, alpha = int(head[0]), int(head[1]), float(head[2]), float(head[3])
    need(1 <= n <= 20000 and 1 <= k <= 8 and 0 <= eps <= 1 and 0.01 <= alpha <= 1, "n, k, eps or alpha out of range")
    total += n
    for _ in range(n):
        ints(k, 0, 100)
    coins = [float(x) for x in line().split()]
    need(len(coins) == n and all(0 <= x < 1 for x in coins), "n coins from 0 to 1")
    ints(n, 0, k - 1)
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
