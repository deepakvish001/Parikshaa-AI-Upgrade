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


t = ints(1, 1, 10)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "M lr decay steps")
    m, lr, decay, steps = int(head[0]), float(head[1]), float(head[2]), int(head[3])
    need(m >= 1 and 0.0001 <= lr <= 10 and 0.00000001 <= decay <= 1 and 0 <= steps <= 10 ** 18, "a number out of range")
    need(0.99e-12 <= lr * decay <= 0.5, "lr * decay out of range")
    need(steps <= 2000 or lr * decay >= 0.000999999, "too many steps for so small a decay")
    total += m
    for low, high in ((0.01, 1000), (0.01, 100)):
        row = [float(v) for v in line().split()]
        need(len(row) == m and all(low <= v <= high for v in row), "M numbers in range")
need(total <= 20000, "the sum of M is at most 20000")

need(AT == len(DATA), "extra lines at the end")
