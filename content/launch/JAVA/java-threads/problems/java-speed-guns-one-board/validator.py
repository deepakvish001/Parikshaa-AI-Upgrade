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


q, = ints(1, 1)
need(q <= 60000, "q is too large")
rush = 0
for _ in range(q):
    a = list(map(int, line().split()))
    if a[0] == 3:
        need(len(a) == 1, "bad reset")
        continue
    if a[0] == 2:
        rush += 1
        need(2 <= a[1] <= 4 and len(a) == a[1] + 2, "bad rush")
        s = a[2:]
    else:
        need(a[0] == 1 and len(a) == 2, "bad line")
        s = a[1:]
    need(all(1 <= x <= 1000000 for x in s), "bad speed")
need(rush <= 100, "too many rushes")

need(AT == len(DATA), "extra lines at the end")
