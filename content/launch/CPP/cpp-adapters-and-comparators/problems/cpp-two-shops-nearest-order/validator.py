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


p1, p2, q = ints(3, -100000, 100000)
need(1 <= q <= 30000, "bad q")
asked = False
for _ in range(q):
    a = line().split()
    need(len(a) >= 2 and a[1] in ("1", "2"), "bad shop")
    if a[0] == "2":
        need(len(a) == 2, "extra value")
        asked = True
    else:
        need(a[0] == "1" and len(a) == 3 and -100000 <= int(a[2]) <= 100000, "bad order")
need(asked, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
