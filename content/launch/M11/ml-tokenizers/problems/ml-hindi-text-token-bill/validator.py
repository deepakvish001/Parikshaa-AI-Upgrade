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
    need(len(head) == 5, "k, m, extra, sends and price")
    k, m, extra, sends = (int(x) for x in head[:4])
    need(1 <= k <= 12 and 1 <= m <= 5000 and 0 <= extra <= 100 and 1000 <= sends <= 1000000, "sizes in range")
    need(10 <= float(head[4]) <= 2000, "price from 10 to 2000")
    total += k * m
    for top in (5000, 20000):
        for _ in range(k):
            need(sum(ints(m, 0, top)) >= 1, "no script is empty as a whole")
need(total <= 60000, "the sum of k times m is at most 60000")

need(AT == len(DATA), "extra lines at the end")
