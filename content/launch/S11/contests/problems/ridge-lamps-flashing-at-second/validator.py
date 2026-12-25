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


q = ints(1, 1, 60000)[0]
on = []
asked = 0
for _ in range(q):
    kind, a, b = ints(3, 0, 10**5)
    need(kind in (1, 2, 3), "bad type")
    if kind == 1:
        need(1 <= a and 0 <= b < a, "bad lamp")
        on.append(True)
    elif kind == 2:
        need(b == 0 and 1 <= a <= len(on) and on[a - 1], "lamp is not on")
        on[a - 1] = False
    else:
        need(b == 0, "unused value")
        asked += 1
need(asked >= 1, "no question")

need(AT == len(DATA), "extra lines at the end")
