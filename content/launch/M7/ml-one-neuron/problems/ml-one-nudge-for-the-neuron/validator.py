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
    row = line().split()
    need(len(row) == 4, "n, d, lr and b")
    n, d = int(row[0]), int(row[1])
    need(1 <= n <= 20000 and 1 <= d <= 50, "n and d in range")
    need(0.001 <= float(row[2]) <= 100 and -1000 <= float(row[3]) <= 1000, "lr and b in range")
    total += n * d
    w = line().split()
    need(len(w) == d and all(-1000 <= float(v) <= 1000 for v in w), "d weights")
    for _ in range(n):
        x = line().split()
        need(len(x) == d + 1 and x[-1] in ("0", "1") and all(-1000 <= float(v) <= 1000 for v in x), "d numbers and y")
need(total <= 60000, "the sum of n times d is at most 60000")

need(AT == len(DATA), "extra lines at the end")
