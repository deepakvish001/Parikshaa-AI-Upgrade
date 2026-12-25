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


n, q = ints(2, 1, 5 * 10**4)
for _ in range(n):
    a, p = ints(2, 0, 10**9)
    need(1 <= p <= 10**5, "p out of range")
asked = False
for _ in range(q):
    kind, x, y, z = ints(4, 0, 10**9)
    if kind == 1:
        need(1 <= x <= n and 1 <= z <= 10**5, "bad change")
    else:
        need(kind == 2 and 1 <= x <= y <= n, "bad question")
        asked = True
need(asked, "no question")

need(AT == len(DATA), "extra lines at the end")
