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


import re
q = ints(1, 1, 1000)[0]
size = {"page": 3, "title": 2, "use": 1, "new": 1, "change": 1, "remove": 1, "rollback": 0, "commit": 0, "written": 0}
known = set()
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    need(all(re.fullmatch("[a-z0-9_-]{1,12}", x) for x in rest), "a name")
    if name == "page":
        need(rest[0] != "-" and rest[0] not in known, "a page is made once")
        need(rest[1] == "-" or rest[1] in known, "the parent is made before")
        known.add(rest[0])
    elif name == "use":
        need(rest[0] in ("1", "2"), "unit 1 or 2")
    elif rest:
        need(rest[0] in known, "an unknown page")
    asked += name in ("new", "change", "remove", "commit", "written")
need(len(known) <= 300, "too many pages")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
