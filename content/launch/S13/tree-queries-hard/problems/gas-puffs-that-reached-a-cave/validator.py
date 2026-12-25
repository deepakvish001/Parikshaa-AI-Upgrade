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
need(2 <= n <= 50000 and 1 <= q <= 50000, "n or q is out of range")
for i, x in enumerate(ints(n - 1, 1)):
    need(x < i + 2, f"p_{i + 2} must be smaller than {i + 2}")
ints(n - 1, 1, 10**4)
asked, now, leaking = 0, 0, set()
for _ in range(q):
    kind, t, v = ints(3, 0)
    need(kind in (1, 2, 3) and 1 <= v <= n, "a line must be 1 t v, 2 t v or 3 t v")
    need(now <= t <= 10**9, "the minutes must not get smaller, and at most 10^9")
    now = t
    if kind == 1:
        need(v not in leaking, "this cave leaks already")
        leaking.add(v)
    elif kind == 2:
        need(v in leaking, "this cave has no open leak")
        leaking.remove(v)
    else:
        asked += 1
need(asked > 0, "no line of kind 3")

need(AT == len(DATA), "extra lines at the end")
