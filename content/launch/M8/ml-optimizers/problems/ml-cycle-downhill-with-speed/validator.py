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
    need(len(head) == 4, "d, steps, lr, keep")
    d, steps, lr, keep = int(head[0]), int(head[1]), float(head[2]), float(head[3])
    need(1 <= d <= 2000 and 0 <= steps <= 2000, "sizes")
    need(0 < lr <= 1 and 0 <= keep <= 0.99, "lr and keep")
    total += (steps + 1) * d
    a = line().split()
    need(len(a) == d and all(-100 <= float(x) <= 100 for x in a), "d starts")
    k = line().split()
    need(len(k) == d and all(0 <= float(x) <= 10 and lr * float(x) <= 1 + 1e-12 for x in k), "d steepnesses")
need(total <= 40000, "the sum of (steps + 1) * d is at most 40000")

need(AT == len(DATA), "extra lines at the end")
