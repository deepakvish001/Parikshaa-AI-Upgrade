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


q, = ints(1, 1)
need(q <= 60000, "q is too large")
for _ in range(q):
    p = line().split()
    size = {"add": 4, "milk": 4, "move": 4, "gone": 3, "best": 1, "twin": 7}
    need(p and p[0] in size and len(p) == size[p[0]], "bad command")
    v = [int(x) for x in p[1:]]
    for i, x in enumerate(v):
        litres = (p[0] in ("add", "milk") and i == 2) or (p[0] == "twin" and i % 3 == 2)
        need((0 <= x <= 1000) if litres else (1 <= x <= 100000), "value out of range")

need(AT == len(DATA), "extra lines at the end")
