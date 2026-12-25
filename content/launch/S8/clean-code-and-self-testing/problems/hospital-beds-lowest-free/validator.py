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
came, left = set(), set()
for i in range(q):
    t = line().split()
    need(len(t) == 2 and t[0] in ("A", "L"), "bad line")
    p = int(t[1])
    need(1 <= p <= 10**5, "patient out of range")
    if t[0] == "A":
        need(p not in came, "arrives twice")
        came.add(p)
    else:
        need(i > 0 and p in came and p not in left, "leaves without being here")
        left.add(p)

need(AT == len(DATA), "extra lines at the end")
