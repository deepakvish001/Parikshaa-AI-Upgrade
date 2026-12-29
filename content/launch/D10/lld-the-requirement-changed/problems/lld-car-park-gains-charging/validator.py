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


q = ints(1, 1, 1000)[0]
last = 0
names = set()
def word(s):
    need(s and all(c.isdigit() or c in "abcdefghijklmnopqrstuvwxyz_-" for c in s), "a name")
def num(s, lo, hi):
    need(s.isdigit() and str(int(s)) == s and lo <= int(s) <= hi, "a number out of range")
size = {"period": 3, "minutes": 2, "stays": 2, "give": 2, "enter": 3, "charge": 2, "fee": 2, "leave": 2, "free": 0}
for i in range(q):
    name, *a = line().split(" ")
    need(i > 0 or name == "park", "the first command is park")
    if name == "park":
        need(len(a) >= 4, "park")
        num(a[0], 1, 50)
        num(a[1], 1, 100)
        num(a[2], 1, 100)
        num(a[3], 0, int(a[0]))
        need(len(a) == 4 + int(a[3]) and len(set(a[4:])) == len(a[4:]), "the slots with chargers")
        for s in a[4:]:
            num(s, 1, int(a[0]))
        continue
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "free":
        continue
    word(a[0])
    if name in ("period", "minutes", "stays"):
        need(a[0] not in names, "a pass name twice")
        names.add(a[0])
        if name == "period":
            num(a[1], 0, 99999)
            num(a[2], int(a[1]) + 1, 100000)
        else:
            num(a[1], 1, 10000 if name == "minutes" else 20)
    elif name == "give":
        need(a[1] in names, "a pass that was not made")
    elif name == "charge":
        num(a[1], 1, 100)
    else:
        need(name != "enter" or a[1] in ("plain", "electric"), "plain or electric")
        num(a[-1], last, 100000)
        last = int(a[-1])

need(AT == len(DATA), "extra lines at the end")
