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


head = line().split()
need(len(head) == 2 and all(x.isdigit() for x in head), "the first line needs m and k")
m, k = int(head[0]), int(head[1])
need(1 <= m <= 10**5, "m is out of range")
need(1 <= k <= 10**18, "k is out of range")
total = 0
for _ in range(m):
    sort, a = ints(2, 1, 10**5)
    need(sort <= 2, "the sort must be 1 or 2")
    need(sort == 1 or a >= 3, "a ring needs at least 3 flasks")
    total += a
need(total <= 10**5, "there are too many flasks")

need(AT == len(DATA), "extra lines at the end")
