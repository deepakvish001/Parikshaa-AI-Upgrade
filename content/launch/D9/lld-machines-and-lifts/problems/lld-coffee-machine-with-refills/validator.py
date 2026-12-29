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
size = {"new": 2, "extra": 3, "double": 1, "refill": 2, "left": 1, "menu": 0, "missing": 1, "cups": 1, "make": 1}
letters = set("abcdefghijklmnopqrstuvwxyz")


def number(w):
    need(w.isdigit() and 1 <= int(w) <= 1000, "a number out of range")
    return int(w)


def word(w):
    need(0 < len(w) <= 20 and set(w) <= letters, "a plain name")


known, asked = set(), 0
for i in range(q):
    name, *a = line().split(" ")
    need(i > 0 or name == "new", "the first command is new")
    if name == "drink":
        need(len(a) >= 2, "a recipe")
        word(a[0])
        k = number(a[1])
        need(k <= 6 and len(a) == 2 + 2 * k and len(set(a[2::2])) == k, "a recipe of k ingredients")
        for w, n in zip(a[2::2], a[3::2]):
            word(w)
            number(n)
        known.add(a[0])
        continue
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "new":
        need(number(a[1]) <= number(a[0]), "lowLevel is above capacity")
        known = set()
    elif name in ("extra", "double"):
        need(a[0] in known, "a drink on the menu")
        made = "double-" + a[0]
        if name == "extra":
            word(a[1])
            number(a[2])
            made = a[0] + "-" + a[1]
        need(len(made) <= 80, "a name too long")
        known.add(made)
    else:
        asked += 1
        if name in ("refill", "left"):
            word(a[0])
        elif a:
            need(0 < len(a[0]) <= 80 and set(a[0]) <= letters | {"-"}, "a name")
        if name == "refill":
            number(a[1])
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
