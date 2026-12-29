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
size = {"open": 1, "item": 3, "total": 0, "paper": 0, "sms": 0, "save": 1, "find": 2}
asked = 0
items = 0
for i in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(i > 0 or name == "open", "the first command is open")
    if name in ("open", "find"):
        need(a[-1].isdigit() and 1 <= int(a[-1]) <= 10000, "number")
    if name in ("save", "find"):
        need(a[0] in ("paper", "sms"), "kind of store")
    if name == "open":
        items = 0
    if name == "item":
        items += 1
        need(a[0].isalnum() and a[0] == a[0].lower() and len(a[0]) <= 12, "item name")
        need(a[1].isdigit() and 1 <= int(a[1]) <= 10000 and a[2].isdigit() and 1 <= int(a[2]) <= 100, "price or quantity")
        need(items <= 20, "too many items")
    asked += name in ("total", "paper", "sms", "find")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
