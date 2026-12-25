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
need(q <= 3 * 10**4, "q is too large")
opened = {}
asked = 0
for _ in range(q):
    t, l, r = ints(3, 1, n if n > 3 else 3)
    need(t <= 3, "bad type")
    need(l <= r <= n, "bad range")
    if t == 1:
        opened[(l, r)] = opened.get((l, r), 0) + 1
    elif t == 2:
        need(opened.get((l, r), 0) > 0, "closing a permit that is not open")
        opened[(l, r)] -= 1
    else:
        asked += 1
need(asked >= 1, "no question")

need(AT == len(DATA), "extra lines at the end")
