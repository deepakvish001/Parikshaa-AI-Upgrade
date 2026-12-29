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
size = {"person": 4, "team": 3, "agency": 4, "add": 3, "cost": 2, "more": 3, "can": 3, "raise": 3}
kind, up, kids = {}, {}, {}
asked = 0

def tall(x):
    return (kind[x] == "team") + max([tall(k) for k in kids.get(x, [])] or [0])

def num(w, hi):
    need(w.isdigit() and 1 <= int(w) <= hi, "a number out of range")
    return int(w)

for _ in range(q):
    p = line().split(" ")
    name = p[0]
    need(name in size and len(p) == size[name], "a command and its words")
    if name in ("person", "team", "agency"):
        need(p[1] not in kind and p[1] != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in p[1]), "a new id")
        kind[p[1]] = name
    else:
        asked += 1
    need(p[1] in kind, "an unknown id")
    if name == "person":
        need(num(p[2], 1000000) <= num(p[3], 1000000), "pay above most")
    elif name == "team":
        num(p[2], 100000000)
    elif name == "agency":
        num(p[2], 50)
        num(p[3], 5000)
    elif name == "add":
        need(kind.get(p[2]) == "team" and p[1] not in up, "a free unit into a team")
        b, deep = p[2], 1
        while b in up:
            b, deep = up[b], deep + 1
        need(b != p[1] and deep + tall(p[1]) <= 20, "a team inside itself, or too deep")
        up[p[1]] = p[2]
        kids.setdefault(p[2], []).append(p[1])
    elif name != "cost":
        num(p[2], 50)
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
