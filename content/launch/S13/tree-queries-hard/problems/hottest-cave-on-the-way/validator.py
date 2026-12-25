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


n, q = ints(2)
need(2 <= n <= 75000 and 1 <= q <= 50000, "n or q is out of range")
for i, x in enumerate(ints(n - 1, 1)):
    need(x < i + 2, f"cave {i + 2} must be dug from a smaller number")
asked = 0
for i in range(q):
    kind, x, y = ints(3, -10 ** 5, 10 ** 5)
    need(kind in (1, 2), "a line must be 1 v r or 2 u v")
    need(1 <= x <= n and (kind == 1 or 1 <= y <= n), "a cave is out of range")
    asked += kind == 2
need(asked > 0, "no line of the second kind")

need(AT == len(DATA), "extra lines at the end")
