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
size = {"put": 3, "left": 2, "sell": 3, "restock": 3, "use": 2, "calls": 1}
good = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(a[0] in (("a", "b") if name in ("put", "calls") else ("1", "2")), "a stock or a counter")
    if name == "use":
        need(a[1] in ("a", "b"), "a stock")
    elif name != "calls":
        need(1 <= len(a[1]) <= 12 and set(a[1]) <= good, "an item")
    if len(a) == 3:
        need(a[2].isdigit() and (0 if name == "put" else 1) <= int(a[2]) <= 1000, "a number")
    asked += name not in ("put", "use")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
