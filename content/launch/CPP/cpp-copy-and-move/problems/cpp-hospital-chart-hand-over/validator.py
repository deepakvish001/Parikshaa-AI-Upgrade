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


k, q = ints(2, 1)
need(k <= 8 and q <= 15000, "k or q is too large")
for _ in range(k):
    n, s = ints(2, 0)
    need(1 <= n <= 500000 and s <= 1000000, "a chart is out of range")
copies = 0
for _ in range(q):
    a = [int(x) for x in line().split()]
    need(a and 1 <= a[0] <= 4 and len(a) == {1: 3, 2: 3, 3: 2, 4: 4}[a[0]], "bad operation")
    need(1 <= a[1] <= k, "bad desk")
    if a[0] in (1, 2):
        need(1 <= a[2] <= k, "bad desk")
        copies += a[0] == 2
    elif a[0] == 4:
        need(0 <= a[2] < 500000 and 0 <= a[3] <= 1000000, "bad set")
need(copies <= 100, "too many photocopies")

need(AT == len(DATA), "extra lines at the end")
