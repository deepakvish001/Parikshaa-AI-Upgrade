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


q = ints(1, 2, 2000)[0]
size = {"board": 2, "cart": 3, "frog": 2, "sparrow": 2, "at": 2, "moves": 2, "move": 4}
asked = 0
for i in range(q):
    name, *a = line().split(" ")
    need(name in size and (i > 0 or name == "board"), "a command, and board first")
    if name in ("cart", "frog", "sparrow"):
        need(a and a[0] in ("red", "blue"), "a side")
        a = a[1:]
    need(len(a) == size[name] and all(x.isdigit() and str(int(x)) == x for x in a), "the numbers of the command")
    n = [int(x) for x in a]
    need(all(x <= 10 for x in n), "a number out of range")
    need(name != "board" or all(1 <= x <= 9 for x in n), "size of the board")
    need(name != "cart" or 1 <= n[0] <= 9, "reach")
    asked += name != "board"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
