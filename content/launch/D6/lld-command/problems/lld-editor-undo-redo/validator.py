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


q = ints(1, 1, 1000)[0]
size = {"open": 1, "insert": 2, "erase": 2, "paint": 1, "undo": 0, "redo": 0, "show": 0}
word = lambda s: 1 <= len(s) <= 8 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in s)
number = lambda s, lo, hi: s.isdigit() and lo <= int(s) <= hi
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "open":
        need(number(a[0], 1, 100), "limit")
    elif name == "insert":
        need(number(a[0], 0, 10000) and word(a[1]), "insert")
    elif name == "erase":
        need(number(a[0], 0, 10000) and number(a[1], 1, 10000), "erase")
    elif name == "paint":
        need(word(a[0]), "colour")
    else:
        asked += 1
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
