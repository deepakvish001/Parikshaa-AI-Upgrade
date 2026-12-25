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


n, q = ints(2, 1, 10**5)
up = ints(n - 1, 1)
for i, u in enumerate(up):
    need(u < i + 2, "a parent must be smaller than its point")
asked = False
for _ in range(q):
    t, v = ints(2, 1, n)
    need(t in (1, 2), "bad type")
    if t == 1:
        need(v >= 2, "point 1 has no line")
    else:
        asked = True
need(asked, "no question")

need(AT == len(DATA), "extra lines at the end")
