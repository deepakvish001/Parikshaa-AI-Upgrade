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
size = {"define": 3, "derive": 2, "tax": 2, "map": 4, "set": 4, "row": 2, "cost": 3, "total": 1}
number = {"define": (2,), "tax": (1,), "map": (1, 2), "set": (1, 2), "row": (1,), "cost": (1, 2)}
known = set()
maps = {}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    n = []
    for k, w in enumerate(a):
        if k in number.get(name, ()):
            need(w.isdigit() and 1 <= int(w) <= 1000, "a number")
            n.append(int(w))
        else:
            need(1 <= len(w) <= 10 and all("a" <= c <= "z" for c in w), "a word of a-z")
    if name == "define":
        need(len(a[1]) == 1, "one symbol")
        known.add(a[0])
    elif name == "derive":
        if a[1] in known:
            known.add(a[0])
    elif name == "map":
        need(max(n) <= 20 and a[3] in known, "the size and a known kind")
        maps[a[0]] = n
    elif name != "tax":
        need(a[0] in maps, "an open map")
        if name == "set":
            need(max(n) <= 25, "row and col")
        elif name in ("row", "cost"):
            need(all(x <= y for x, y in zip(n, maps[a[0]])), "inside the map")
    asked += name != "map"
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
