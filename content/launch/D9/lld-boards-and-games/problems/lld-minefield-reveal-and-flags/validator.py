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


def number(x, lo, hi):
    return x.isdigit() and str(int(x)) == x and lo <= int(x) <= hi


said = 0
for i in range(q):
    name, *a = line().split(" ")
    need(i > 0 or name == "new", "the first command is new")
    if name == "new":
        need(len(a) >= 4 and number(a[0], 1, 16) and number(a[1], 1, 16), "rows and cols")
        r, c = int(a[0]), int(a[1])
        need(a[2] in ("all", "sides", "jumps") and number(a[3], 0, r * c - 1), "near and k")
        spots = a[4:]
        need(len(spots) == 2 * int(a[3]), "two numbers for each mine")
        cells = list(zip(spots[::2], spots[1::2]))
        need(all(number(x, 0, r - 1) and number(y, 0, c - 1) for x, y in cells), "a mine outside")
        need(len(set(cells)) == len(cells), "a mine twice")
    elif name == "watch":
        need(len(a) == 1 and 1 <= len(a[0]) <= 12 and all(ch in "abcdefghijklmnopqrstuvwxyz0123456789_-" for ch in a[0]), "a name")
    elif name in ("reveal", "flag", "around"):
        need(len(a) == 2 and all(number(x, 0, 20) for x in a), "row and col")
        said += 1
    else:
        need(name in ("state", "left", "show") and not a, "a command")
        said += 1
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
