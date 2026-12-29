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
size = {"price": 3, "order": 4, "refund": 3, "total": 1, "try": 2}
asked = 0
word = lambda s: s and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in s)
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name] and all(word(x) for x in a), "a command and its words")
    need(name == "try" or a[0] in ("north", "south"), "the shop")
    if name == "price":
        need(a[2].isdigit() and int(a[2]) <= 1000, "rupees")
    elif name == "order":
        need(a[3].isdigit() and 1 <= int(a[3]) <= 100, "count")
    elif name == "refund":
        need(a[2].isdigit() and 1 <= int(a[2]) <= 100000, "amount")
    elif name == "try":
        need(all(x.isdigit() for x in a) and int(a[0]) <= 1000 and 1 <= int(a[1]) <= 100, "try")
    asked += name != "price"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
