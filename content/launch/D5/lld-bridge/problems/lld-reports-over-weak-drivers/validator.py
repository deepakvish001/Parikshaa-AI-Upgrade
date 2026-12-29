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


q = ints(1, 1, 400)[0]
def word(x):
    return 1 <= len(x) <= 12 and all((c.isascii() and c.islower()) or c.isdigit() or c in "-_" for c in x)
def number(x, hi):
    return x.isdigit() and str(int(x)) == x and 1 <= int(x) <= hi
size = {"driver": 1, "learn": 1, "total": 1, "top": 2, "sale": 3, "lines": 2, "rows": 2, "sum": 2, "dump": 0}
drivers, reports, asked = set(), set(), 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name] + 1, "a command and its words")
    key, a = rest[0], rest[1:]
    need(word(key), "a name")
    if name == "driver":
        need(key not in drivers and a[0] in ("none", "days", "sum", "both"), "a new driver and its skills")
        drivers.add(key)
    elif name in ("learn", "dump"):
        need(key in drivers, "unknown driver")
        need(name == "dump" or a[0] in ("days", "sum"), "a skill")
        asked += name == "dump"
    elif name in ("total", "top"):
        need(key not in reports and a[0] in drivers, "a new report over a known driver")
        need(name == "total" or number(a[1], 5), "count")
        reports.add(key)
    else:
        need(key in reports, "unknown report")
        if name == "sale":
            need(number(a[0], 1000) and word(a[1]) and number(a[2], 10000), "a sale")
        else:
            need(number(a[0], 1000) and number(a[1], 1000) and int(a[0]) <= int(a[1]), "the days")
            asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
