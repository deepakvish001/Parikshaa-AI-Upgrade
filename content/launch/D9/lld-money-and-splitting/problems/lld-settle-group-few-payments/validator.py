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
size = {"group": 1, "join": 1, "leave": 1, "balance": 1, "plan": 1, "suggest": 0, "settle": 0, "pay": 3}
people = set()
asked = 0
def person(word):
    need(1 <= len(word) <= 12 and word.isascii() and word.isalpha() and word.islower(), "a name")
    people.add(word)
def money(word):
    need(word.isdigit() and 1 <= int(word) <= 1000000, "an amount")
for i in range(q):
    name, *a = line().split(" ")
    need(i > 0 or name == "group", "the first command is group")
    if name == "spend":
        need(len(a) >= 4 and a[2].isdigit() and 1 <= int(a[2]) <= 20 and len(a) == 3 + int(a[2]), "spend")
        for x in [a[0]] + a[3:]:
            person(x)
        money(a[1])
    else:
        need(name in size and len(a) == size[name], "a command")
        if name == "plan":
            need(a[0] in ("few", "first"), "a planner")
        elif name == "group":
            need(1 <= len(a[0]) <= 12 and a[0].isascii() and a[0].isalpha() and a[0].islower(), "a group")
        else:
            for x in a[:2]:
                person(x)
            if name == "pay":
                money(a[2])
    asked += name not in ("group", "plan")
need(asked > 0, "nothing is printed")
need(len(people) <= 20, "too many names")

need(AT == len(DATA), "extra lines at the end")
