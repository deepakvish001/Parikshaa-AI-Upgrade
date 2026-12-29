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


q = ints(1, 1, 300)[0]
size = {"file": 4, "folder": 3, "log": 4, "move": 3, "size": 2, "path": 2, "names": 2, "grow": 3}
kind = {}
asked = 0
for _ in range(q):
    p = line().split(" ")
    name = p[0]
    need(name in size and len(p) == size[name], "a command and its words")
    need(all(1 <= len(w) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in w) for w in p[1:]), "a word")
    if name in ("file", "folder", "log"):
        need(p[1] not in kind, "a new id")
        kind[p[1]] = name
    need(p[1] in kind, "an unknown id")
    if name in ("file", "log", "grow"):
        need(p[-1].isdigit() and 1 <= int(p[-1]) <= 100000, "kb")
    need(name != "move" or kind.get(p[2]) == "folder", "a move into a folder")
    need(name != "names" or kind[p[1]] == "folder", "names of a folder")
    need(name != "grow" or kind[p[1]] == "log", "only a log grows")
    asked += name in ("move", "size", "path", "names")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
