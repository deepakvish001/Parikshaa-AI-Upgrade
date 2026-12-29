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
size = {"cache": 3, "put": 3, "get": 2, "remove": 2, "keys": 1, "resize": 2, "rule": 2, "calls": 0}
kinds = ("oldest", "recent", "used", "longest")
good = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
names = set()
printed = 0
for _ in range(q):
    what, *w = line().split(" ")
    need(what in size and len(w) == size[what], "a command and its words")
    need(all(1 <= len(x) <= 12 and set(x) <= good for x in w), "a word")
    if what in ("cache", "resize"):
        need(w[1].isdigit() and 1 <= int(w[1]) <= 200, "capacity")
    if what in ("cache", "rule"):
        need(w[-1] in kinds, "kind of rule")
    if what == "cache":
        need(w[0] not in names, "a name twice")
        names.add(w[0])
    elif what != "calls":
        need(w[0] in names, "an unknown cache")
    printed += what not in ("cache", "rule")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
