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
q = ints(1, 1, 2000)[0]
size = {"new": 0, "reopen": 0, "names": 0, "lines": 0, "save": 2, "remove": 1, "find": 1, "check": 1}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    if name == "check":
        need(rest[0] in ("map", "log", "zero", "liar", "old", "keep", "adding"), "a kind of store")
    elif rest:
        need(re.fullmatch("[a-z0-9_-]{1,12}", rest[0]), "a name")
    if name == "save":
        need(re.fullmatch("[0-9]{1,6}", rest[1]) and int(rest[1]) <= 100000, "balance")
    asked += name not in ("new", "reopen", "save")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
