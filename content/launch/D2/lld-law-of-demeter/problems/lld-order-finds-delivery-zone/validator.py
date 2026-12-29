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


q = ints(1, 1, 2000)[0]
size = {"city": 2, "rezone": 2, "customer": 1, "home": 2, "village": 2, "order": 3, "counter": 2, "ask": 1, "ship": 1}
cities, customers, orders, printed = set(), set(), set(), 0
def number(x, top):
    need(x.isdigit() and 1 <= int(x) <= top, "a number out of range")
def fresh(x, names):
    need(x not in names and 0 < len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x), "a new name")
    names.add(x)
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "city":
        fresh(a[0], cities)
    elif name == "customer":
        fresh(a[0], customers)
    elif name in ("order", "counter"):
        fresh(a[0], orders)
        number(a[-1], 100000)
        need(name == "counter" or a[1] in customers, "an unknown customer")
    elif name == "rezone":
        need(a[0] in cities, "an unknown city")
    elif name in ("home", "village"):
        need(a[0] in customers and (name == "village" or a[1] in cities), "an unknown name")
    else:
        need(a[0] in orders, "an unknown order")
        printed += 1
    if name in ("city", "rezone", "village"):
        number(a[1], 9)
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
