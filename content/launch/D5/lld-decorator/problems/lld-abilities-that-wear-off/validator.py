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
size = {"strong": 2, "rage": 1, "cap": 2, "gain": 2, "lose": 2, "train": 3, "power": 1, "shield": 1, "at": 1}
made, asked = set(), 0
def number(s, lo):
    need(s.isdigit() and lo <= int(s) <= 1000, "a number out of range")
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name in ("strong", "rage", "cap"):
        need(1 <= len(a[0]) <= 10 and all("a" <= c <= "z" for c in a[0]), "a name of a-z")
        need(a[0] not in made, "a name made twice")
        made.add(a[0])
        need(len(made) <= 20, "too many abilities")
        if name != "rage":
            number(a[1], 1)
        continue
    asked += name != "train"
    if name == "at":
        need(a[0] in made, "an unknown ability")
        continue
    need(a[0] in ("a", "b"), "a player")
    if name in ("gain", "lose"):
        need(a[1] in made, "an unknown ability")
    if name == "train":
        number(a[1], 0)
        number(a[2], 0)
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
