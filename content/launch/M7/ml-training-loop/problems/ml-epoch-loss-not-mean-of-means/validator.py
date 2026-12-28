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
    n, size, keep, epochs, step = ints(5, 0, 1000000)
    need(n >= 1 and size >= 1 and keep <= 1 and 1 <= epochs <= 1000, "n, size, keep_last and epochs in range")
    need(keep == 1 or size <= n, "size is at most n when keep_last is 0")
    many = epochs * ((n + size - 1) // size if keep else n // size)
    total += many
    need(1 <= step <= many, "step is one of the steps")
    row = line().split()
    need(len(row) == many and all(0 <= float(v) <= 1000 for v in row), "one loss from 0 to 1000 for each step")
need(total <= 50000, "at most 50000 steps in all")

need(AT == len(DATA), "extra lines at the end")
