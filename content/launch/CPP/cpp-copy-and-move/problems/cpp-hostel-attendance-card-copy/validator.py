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


n, q = ints(2, 1)
need(n <= 100 and q <= 5000, "n or q is too large")
ints(n, 0, 1000)
for _ in range(q):
    a = list(map(int, line().split()))
    need(a and a[0] in (1, 2, 3) and len(a) == (4 if a[0] == 1 else 3), "bad command")
    need(1 <= a[1] <= 5, "no such card")
    if a[0] == 2:
        need(1 <= a[2] <= 5, "no such card")
    else:
        need(1 <= a[2] <= n, "no such slot")
        if a[0] == 1:
            need(0 <= a[3] <= 1000, "v out of range")

need(AT == len(DATA), "extra lines at the end")
