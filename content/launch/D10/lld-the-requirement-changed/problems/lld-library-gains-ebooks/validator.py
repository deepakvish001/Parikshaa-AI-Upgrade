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
day, asked = 1, 0
size = {"library": 1, "paper": 2, "ebook": 3, "game": 1, "lend": 3, "back": 3, "loans": 2}
def word(x):
    need(0 < len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x), "a name")
def number(x, hi):
    need(x.isdigit() and 1 <= int(x) <= hi, "a number out of range")
for i in range(q):
    name, *a = line().split(" ")
    need(i > 0 or name == "library", "the first command is a library")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "library":
        number(a[0], 10)
        day = 1
    elif name in ("lend", "back", "loans"):
        for x in a[:-1]:
            word(x)
        number(a[-1], 10000)
        need(int(a[-1]) >= day, "days never go down")
        day = int(a[-1])
    else:
        word(a[0])
        for x in a[1:]:
            number(x, 100)
    asked += name != "library"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
