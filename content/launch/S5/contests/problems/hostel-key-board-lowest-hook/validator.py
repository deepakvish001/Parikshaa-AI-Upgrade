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
out = set()
for i in range(q):
    t, x = ints(2, 1, 10**5)
    need(x <= n, "x must be at most n")
    need(t in (1, 2), "t must be 1 or 2")
    if t == 1:
        need(x not in out, f"key {x} is not on the board")
        out.add(x)
    else:
        need(x in out, f"key {x} is not out")
        out.remove(x)

need(AT == len(DATA), "extra lines at the end")
