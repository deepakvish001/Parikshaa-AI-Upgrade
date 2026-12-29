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


q = ints(1, 1, 600)[0]
size = {"game": 3, "turn": 1, "room": 1, "link": 2, "foe": 2, "walk": 1, "pick": 2, "drop": 1, "fight": 0, "show": 0, "spoil": 0, "demo": 7}
games, printed = 0, 0
def number(x, lo, hi):
    need(x.isdigit() and lo <= int(x) <= hi, "a number out of range")
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(0 < len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x) for x in a), "a word")
    printed += name not in ("game", "turn", "spoil")
    if name == "game":
        games += 1
        number(a[1], 1, 20)
        number(a[2], 1, 50)
    elif name == "demo":
        for x in a[1:4]:
            number(x, 0, 20)
        number(a[6], 1, 1000)
    else:
        need(games > 0, "a game comes first")
        if name == "turn":
            number(a[0], 1, games)
        elif name == "foe":
            number(a[1], 1, 30)
        elif name == "pick":
            number(a[1], 1, 1000)
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
