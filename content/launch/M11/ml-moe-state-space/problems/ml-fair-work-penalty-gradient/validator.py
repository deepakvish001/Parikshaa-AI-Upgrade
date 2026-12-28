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
    need(len(head) == 3, "n E weight")
    n, E, weight = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 8000 and 1 <= E <= 8 and 0.01 <= weight <= 100000, "sizes")
    total += n
    ints(n, 0, 1)
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == E and all(-5000 <= x <= 5000 and x * 4 == int(x * 4) for x in row), "E scores, multiples of 0.25")
need(total <= 8000, "the sum of n is at most 8000")

need(AT == len(DATA), "extra lines at the end")
