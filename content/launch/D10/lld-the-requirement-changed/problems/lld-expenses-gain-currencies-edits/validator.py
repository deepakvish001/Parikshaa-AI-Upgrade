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


q = ints(1, 1, 500)[0]
people = None
def word(x):
    need(0 < len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x), "a name")
def number(x, hi):
    need(x.isdigit() and 1 <= int(x) <= hi, "a number out of range")
def names(a):
    need(len(a) >= 2 and a[0].isdigit() and int(a[0]) == len(a) - 1 and len(a) <= 7, "the number of names")
    need(len(set(a[1:])) == len(a) - 1, "a name twice")
    for x in a[1:]:
        word(x)
    return a[1:]
asked = 0
for i in range(q):
    name, *a = line().split(" ")
    need(i > 0 or name == "book", "the first command is a book")
    if name == "book":
        need(len(a) >= 3 and a[0] in ("plain", "fee"), "a book")
        people = names(a[1:])
    elif name == "rate":
        need(len(a) == 3 and a[0] != "inr", "a rate")
        word(a[0]); number(a[1], 365); number(a[2], 200)
    elif name == "add":
        need(len(a) >= 7 and a[2] in people, "an expense")
        word(a[0]); word(a[4]); number(a[1], 365); number(a[3], 10000)
        need(all(x in people for x in names(a[5:])), "a sharer")
    elif name == "edit":
        need(len(a) >= 5, "an edit")
        word(a[0]); number(a[1], 365); number(a[2], 10000)
        need(all(x in people for x in names(a[3:])), "a sharer")
    else:
        need(name in ("remove", "history", "balances") and len(a) == 1, "a command")
        number(a[0], 365) if name == "balances" else word(a[0])
    asked += name not in ("book", "rate")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
