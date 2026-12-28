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
for _ in range(c):
    head = line().split()
    need(len(head) == 4, "n g s v")
    n, g = int(head[0]), int(head[1])
    need(1 <= n <= 400 and 1 <= g <= 12, "a size is out of range")
    need(0.1 <= float(head[2]) <= 100 and 0.01 <= float(head[3]) <= 100, "a variance is out of range")
    for size, lo, hi in ((n, 0, 1000), (n, -100, 100), (g, 0.1, 1000)):
        row = [float(x) for x in line().split()]
        need(len(row) == size and all(lo <= x <= hi for x in row), "a row has a wrong length or a value out of range")
    need(len(set(row)) == g, "the length scales are different")

need(AT == len(DATA), "extra lines at the end")
