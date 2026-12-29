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
size = {"extend": 2, "stick": 1, "close": 1, "open": 1, "send": 1, "all": 0, "moved": 0, "where": 1}
items, last, grown, printed = set(), {}, {}, 0
for _ in range(q):
    name, *a = line().split(" ")
    need(all(0 < len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x) for x in a), "a name")
    if name in ("parcel", "envelope"):
        way = a[1:]
        need(2 <= len(way) <= 6 and all(x != y for x, y in zip(way, way[1:])), "a route")
        if a[0] not in items and name == "parcel":
            last[a[0]], grown[a[0]] = way[-1], 0
        items.add(a[0])
        printed += 1
        continue
    need(name in size and len(a) == size[name], "a command and its words")
    if name in ("extend", "stick", "close", "open"):
        need(a[0] in last, "a parcel of the desk")
    if name == "extend":
        need(a[1] != last[a[0]] and grown[a[0]] < 10, "extend")
        last[a[0]] = a[1]
        grown[a[0]] += 1
    printed += name not in ("extend", "stick", "open")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
