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


n = ints(1, 1, 7 * 10**4)[0]
saved = ints(n, 1, n)
side = ints(n, 1, n)
need(len(set(saved)) == n and len(set(side)) == n, "both lists must be permutations")
where = {x: k for k, x in enumerate(side)}
stack = [(0, n, 0)]
at = 0
while stack:
    lo, hi, d = stack.pop()
    k = where[saved[at]]
    at += 1
    need(lo <= k < hi, "the lists do not come from one menu")
    a, b = (lo, k), (k + 1, hi)
    if d % 2:
        a, b = b, a
    for s, e in (b, a):
        if s < e:
            stack.append((s, e, d + 1))

need(AT == len(DATA), "extra lines at the end")
