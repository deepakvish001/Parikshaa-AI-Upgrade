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


q = ints(1, 2, 300)[0]
def good(name):
    return 0 < len(name) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in name)
top = {"para": 1000, "outline": 12, "shelf": 12}
level = 0
asked = 0
for i in range(q):
    name, *a = line().split(" ")
    need(i > 0 or name == "doc", "the first command is doc")
    if name in ("close", "count", "shelfcount"):
        need(not a, "no words after this command")
    elif name in top:
        need(len(a) == 1 and a[0].isdigit() and a[0] == str(int(a[0])) and 1 <= int(a[0]) <= top[name], "a number out of range")
    else:
        need(name in ("doc", "open", "picture", "trace") and len(a) == 1 and good(a[0]), "a known command and a name")
    if name == "doc":
        level = 1
    elif name == "open":
        level += 1
        need(level <= 12, "too many sections inside one another")
    elif name == "close":
        level = max(1, level - 1)
    asked += name in ("count", "shelfcount", "outline", "shelf", "trace")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
