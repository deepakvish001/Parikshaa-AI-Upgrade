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


t = ints(1, 1, 40)[0]
total = 0


def rows(n, count, top):
    for _ in range(n):
        row = line().split()
        need(len(row) == count and all(-top <= float(x) <= top for x in row), "a row has a wrong length or a number out of range")


for _ in range(t):
    L, n, d, V = ints(4, 1, 1000)
    need(L <= 12 and n <= 60 and d <= 48 and V >= 2, "a size is out of range")
    total += ((L + 1) * n + V) * d
    rows((L + 1) * n, d, 100)
    rows(2 + V, d, 10)
need(total <= 90000, "the sum of ((L + 1) * n + V) * d is at most 90000")

need(AT == len(DATA), "extra lines at the end")
