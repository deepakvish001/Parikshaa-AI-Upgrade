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
size = {"add": 4, "marks": 1, "rank": 1}
plain = {"byname", "younger", "flip", "pack", "clear", "use", "names"}
seen, parts, asked = set(), 0, 0
for _ in range(q):
    name, *rest = line().split(" ")
    need((name in size or name in plain) and len(rest) == size.get(name, 0), "a command and its words")
    if name in ("add", "rank"):
        need(re.fullmatch(r"[a-z0-9_-]{1,12}", rest[0]), "a name")
    if name == "add":
        need(rest[0] not in seen, "a name twice")
        seen.add(rest[0])
        need(all(x.isdigit() for x in rest[1:]), "whole numbers")
        m, s, age = map(int, rest[1:])
        need(m <= 100 and s <= 100 and 5 <= age <= 30, "a number out of range")
    if name == "marks":
        need(rest[0] in ("maths", "science", "total"), "subject")
    if name == "flip":
        need(parts > 0, "flip needs a rule")
    if name in ("marks", "byname", "younger"):
        parts += 1
    if name == "pack":
        parts = 1
    if name == "clear":
        parts = 0
    asked += name in ("names", "rank")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
