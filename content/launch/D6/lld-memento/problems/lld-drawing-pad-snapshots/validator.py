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
size = {"pad": 1, "draw": 2, "recolor": 2, "show": 0, "save": 1, "restore": 1, "blank": 0}
asked = 0
def word(x):
    return 1 <= len(x) <= 10 and all("a" <= c <= "z" for c in x)
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "pad":
        need(a[0] in ("1", "2"), "pad 1 or 2")
    elif name == "recolor":
        need(a[0].isdigit() and 1 <= int(a[0]) <= 2000 and word(a[1]), "place and color")
    else:
        need(all(word(x) for x in a), "words of 1 to 10 letters")
    asked += name in ("recolor", "show", "restore", "blank")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
