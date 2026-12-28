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


def floats(count):
    row = line().split()
    need(len(row) == count and all(-100 <= float(v) <= 100 for v in row), "numbers from -100 to 100")


for _ in range(t):
    head = line().split()
    need(len(head) == 3, "n, k and b")
    n, k = int(head[0]), int(head[1])
    need(1 <= n <= 2000 and 1 <= k <= 6 and -100 <= float(head[2]) <= 100, "n, k or b out of range")
    total += n
    for _ in range(n):
        floats(k)
    floats(k)
    floats(n)
need(total <= 4000, "the sum of n is at most 4000")

need(AT == len(DATA), "extra lines at the end")
