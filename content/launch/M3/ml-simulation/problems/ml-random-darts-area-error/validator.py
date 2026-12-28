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
    need(len(row) == 3, "n, a and b")
    n, a, b = int(row[0]), float(row[1]), float(row[2])
    need(2 <= n <= 50000, "n from 2 to 50000")
    need(-100 <= a < b <= 100, "a is below b, both from -100 to 100")
    total += n
    row = line().split()
    need(len(row) == 4 and all(-100 <= float(x) <= 100 for x in row), "p q r w from -100 to 100")
    row = line().split()
    need(len(row) == n and all(0 <= float(x) < 1 for x in row), "n numbers from 0 to below 1")
need(total <= 50000, "the sum of n is at most 50000")

need(AT == len(DATA), "extra lines at the end")
