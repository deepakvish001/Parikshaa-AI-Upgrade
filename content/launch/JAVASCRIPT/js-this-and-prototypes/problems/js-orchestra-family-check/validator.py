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


q = ints(1, 1, 4000)[0]
fams, things, movable, asked = set(), set(), set(), False
builtin = {"Object", "Array", "Function", "String", "Number"}
for i in range(q):
    w = line().split()
    c = w[0]
    need(len(w) == (2 if c == "swap" else 3), "words")
    if c == "family":
        need(w[1] not in fams and w[1] not in builtin and len(w[1]) <= 8 and (w[2] == "-" or w[2] in fams), "family")
        fams.add(w[1])
    elif c in ("player", "clone", "proto"):
        need(w[1] not in things and len(w[1]) <= 8, "name")
        need(w[2] in (things if c == "clone" else fams), "source")
        things.add(w[1])
        if c != "proto":
            movable.add(w[1])
    elif c == "move":
        need(w[1] in movable and w[2] in fams, "move")
    elif c == "swap":
        need(w[1] in fams, "swap")
    else:
        need(c in ("ask", "lit"), "command")
        need(w[1] in things if c == "ask" else w[1] in ("number", "string", "boolean", "null", "undefined", "object", "bare", "array", "function"), "value")
        need(w[2] in fams or w[2] in builtin, "type")
        asked = True
need(asked, "no question")

need(AT == len(DATA), "extra lines at the end")
