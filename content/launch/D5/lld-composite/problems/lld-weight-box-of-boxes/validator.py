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
kind, up, kids = {}, {}, {}
asked = 0

def tall(x):
    return (kind[x] == "box") + max([tall(k) for k in kids.get(x, [])] or [0])

for _ in range(q):
    p = line().split(" ")
    need(len(p) == (2 if p[0] == "weight" else 3), "a command and its words")
    name, key = p[0], p[1]
    if name in ("item", "box", "bottle"):
        need(key not in kind and key != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in key), "a new name")
        kind[key] = name
    need(key in kind, "an unknown name")
    if name in ("item", "box", "bottle", "pour"):
        need(p[2].isdigit() and 1 <= int(p[2]) <= 10000, "grams")
        need(name != "pour" or kind[key] == "bottle", "only a bottle takes water")
    elif name == "put":
        need(kind.get(p[2]) == "box" and key not in up, "put a free thing into a box")
        b, deep = p[2], 1
        while b in up:
            b, deep = up[b], deep + 1
        need(b != key, "a box inside itself")
        need(deep + tall(key) <= 50, "too deep")
        up[key] = p[2]
        kids.setdefault(p[2], []).append(key)
    else:
        need(name == "weight", "an unknown command")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
