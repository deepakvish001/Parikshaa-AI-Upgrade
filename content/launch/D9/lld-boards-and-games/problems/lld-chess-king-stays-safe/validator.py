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


q = ints(1, 1, 400)[0]
size = {"new": 1, "other": 0, "place": 4, "move": 5, "moves": 2, "state": 1}
said = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "place":
        need(a.pop(0) in ("king", "rook", "bishop", "knight", "scout"), "kind")
    if name in ("place", "move", "state"):
        need(a.pop(0) in ("white", "black"), "side")
    need(all(len(x) == 1 and x in "0123456789" for x in a), "a digit")
    need(name != "new" or 3 <= int(a[0]) <= 8, "size")
    said += name not in ("new", "other")
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
