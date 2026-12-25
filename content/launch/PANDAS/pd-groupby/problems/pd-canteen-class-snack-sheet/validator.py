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


(t,) = ints(1, 1, 60)
total = 0
for _ in range(t):
    (n,) = ints(1, 1, 2000)
    total += n
    for _ in range(n):
        p = line().split()
        need(len(p) == 4, "an order has four values")
        need(p[0].isdigit() and 1 <= int(p[0]) <= 12, "bad std")
        need(len(p[1]) == 1 and p[1] in "ABCDEF", "bad section")
        need(p[2].isalpha() and p[2].islower() and len(p[2]) <= 10, "bad snack")
        need(p[3].isdigit() and 1 <= int(p[3]) <= 10, "bad plates")
need(total <= 20000, "too many orders")

need(AT == len(DATA), "extra lines at the end")
