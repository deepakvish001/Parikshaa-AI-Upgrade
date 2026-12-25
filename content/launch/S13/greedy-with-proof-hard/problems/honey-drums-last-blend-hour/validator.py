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


k, q = ints(2, 1, 10**5)
need(k >= 2, "k is at least 2")
many = {}
alive = 0
for _ in range(q):
    kind, a = ints(2, 0, 99999)
    need(kind in (1, 2), "the type is 1 or 2")
    if kind == 1:
        many[a] = many.get(a, 0) + 1
        alive += 1
    else:
        need(many.get(a, 0) > 0, "this drum is not in the plan")
        many[a] -= 1
        alive -= 1
    need(alive > 0, "the plan is empty after a change")

need(AT == len(DATA), "extra lines at the end")
