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


n, a, b = ints(3, -3000, 30000)
need(1 <= n <= 30000 and -3000 <= a <= 3000 and -3000 <= b <= 3000, "n, a or b out of range")
need(a != 0 or b != 0, "(a, b) is the origin")
for _ in range(n):
    x, y, w = ints(3, -10**9, 10**9)
    need(-3000 <= x <= 3000 and -3000 <= y <= 3000 and (x != 0 or y != 0), "bad point")

need(AT == len(DATA), "extra lines at the end")
