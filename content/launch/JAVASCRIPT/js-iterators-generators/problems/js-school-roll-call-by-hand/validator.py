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


first, step, last = ints(3, -10**12, 10**12)
need(1 <= step <= 10**9, "step is out of range")
q, = ints(1, 1, 2000)
made = set()
for _ in range(q):
    p = line().split()
    need(p[0] in ("make", "next", "take", "rest"), "unknown command")
    need(len(p) == (3 if p[0] == "rest" else 2), "wrong number of words")
    if p[0] != "take":
        need(p[1] in ("0", "1", "2"), "bad slot")
        if p[0] == "make":
            made.add(p[1])
        else:
            need(p[1] in made, "slot not made")
    if p[0] in ("take", "rest"):
        need(1 <= int(p[-1]) <= 50, "bad k")

need(AT == len(DATA), "extra lines at the end")
