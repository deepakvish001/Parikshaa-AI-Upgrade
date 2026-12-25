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


t = ints(1, 1)[0]
need(t <= 200, "t is too large")
total = 0
for _ in range(t):
    limit, g = ints(2, 0)
    need(1 <= limit <= 1000 and g <= 50, "a bus is out of range")
    for _ in range(g):
        part = [int(v) for v in line().split()]
        need(len(part) >= 1 and 0 <= part[0] <= 1000 and len(part) == part[0] + 1, "a group is wrong")
        need(all(1 <= v <= 1000 for v in part[1:]), "a weight is out of range")
        total += part[0]
need(total <= 20000, "too many weights")

need(AT == len(DATA), "extra lines at the end")
