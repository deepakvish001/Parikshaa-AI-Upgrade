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


first, gap, off, last = ints(4, 0, 100000)
need(1 <= first <= 1000 and 1 <= gap <= 1000 and 2 <= off <= 10, "out of range")
q, = ints(1, 1, 1000)
made = set()
for _ in range(q):
    p = line().split()
    need(p[0] in ("make", "next", "rest"), "unknown command")
    need(len(p) == (3 if p[0] == "rest" else 2) and p[1] in ("0", "1", "2"), "bad command")
    if p[0] == "make":
        made.add(p[1])
    else:
        need(p[1] in made, "slot not made")
    if p[0] == "rest":
        need(1 <= int(p[2]) <= 50, "bad k")

need(AT == len(DATA), "extra lines at the end")
