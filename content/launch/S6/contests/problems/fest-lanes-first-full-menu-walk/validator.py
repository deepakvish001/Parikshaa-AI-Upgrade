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


n, k, m = line().split()
need(n.isdigit() and k.isdigit() and m.isdigit(), "n k m are numbers")
n, k, m = int(n), int(k), int(m)
need(1 <= n <= 40000, "n out of range")
need(1 <= k <= n, "k out of range")
need(0 <= m <= 40000, "m out of range")
ints(n, 1, k)
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b, "a lane joins two different stalls")

need(AT == len(DATA), "extra lines at the end")
