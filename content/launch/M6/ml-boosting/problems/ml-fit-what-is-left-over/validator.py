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
total = asked = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n q M rate")
    n, q, rounds, rate = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= n <= 20000 and 1 <= q <= 5000 and 0 <= rounds <= 1000 and 0 < rate <= 1, "sizes and rate in range")
    total += n
    asked += q
    ints(n, 0, 100000)
    row = line().split()
    need(len(row) == n and all(0 <= float(v) <= 100 for v in row), "n yields from 0 to 100")
    ints(q, 0, 100000)
need(total <= 20000 and asked <= 5000, "the sums of n and q are in range")

need(AT == len(DATA), "extra lines at the end")
