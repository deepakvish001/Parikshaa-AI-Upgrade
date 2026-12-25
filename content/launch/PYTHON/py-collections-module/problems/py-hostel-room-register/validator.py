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


n, q = ints(2, 0, 10000)
size = {}
for _ in range(n):
    a = line().split()
    need(len(a) == 2 and a[0].isdigit() and 1 <= int(a[0]) <= 1000000, "bad record")
    need(1 <= len(a[1]) <= 8 and a[1].isalpha() and a[1].islower(), "bad name")
    size[int(a[0])] = size.get(int(a[0]), 0) + 1
total = 0
for _ in range(q):
    x = ints(1, 1, 1000000)[0]
    total += size.get(x, 0)
need(total <= 100000, "too much output")

need(AT == len(DATA), "extra lines at the end")
