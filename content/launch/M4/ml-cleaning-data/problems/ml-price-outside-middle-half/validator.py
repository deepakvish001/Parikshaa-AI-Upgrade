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
    need(len(head) == 3, "n c k")
    n, c, k = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 5000 and 1 <= c <= 100, "1 to 5000 shops, 1 to 100 items")
    need(0 <= k <= 5 and k * 4 == int(k * 4), "k is a multiple of 0.25 from 0 to 5")
    total += n * c
    need(total <= 100000, "the sum of n * c is at most 100000")
    for _ in range(n):
        ints(c, 1, 100000)

need(AT == len(DATA), "extra lines at the end")
