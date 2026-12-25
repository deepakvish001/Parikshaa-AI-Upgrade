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


n, q = ints(2, 1, 40000)
if n > 1:
    up = ints(n - 1, 1)
    for i, p in enumerate(up):
        need(p < i + 2, f"the parent of junction {i + 2} must be smaller")
asked = 0
for i in range(q):
    t, v = ints(2, 1, 40000)
    need(t <= 2 and v <= n, "bad event")
    asked += t == 2
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")
