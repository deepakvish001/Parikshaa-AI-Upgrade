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
size, moved, asked = 0, False, 0
def squares(a):
    need(all(x.isdigit() and int(x) < size for x in a), "a square of the board")
for i in range(q):
    name, *a = line().split(" ")
    need(i > 0 or name == "board", "the first command is a board")
    if name == "board":
        need(len(a) == 1 and a[0].isdigit() and 2 <= int(a[0]) <= 8, "size")
        size, moved = int(a[0]), False
    elif name == "place":
        need(len(a) == 4 and not moved, "pieces are placed before the first move")
        squares(a[:2])
        need(a[2] in ("white", "black") and a[3] in ("elephant", "horse", "camel", "runner"), "side or kind")
    elif name == "move":
        need(len(a) == 4, "a move")
        squares(a)
        moved = True
    elif name == "taken":
        need(len(a) == 1 and a[0] in ("white", "black"), "a side")
    else:
        need(name in ("undo", "redo", "show") and not a, "a command")
    asked += name != "board"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
