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
size = {"member": 1, "team": 1, "project": 2, "vendor": 4, "deliver": 1, "task": 4, "work": 2, "add": 2, "watch": 1, "line": 1, "busiest": 0}
kinds, tasks, joined, printed = {}, set(), set(), 0
def number(x, lo, hi):
    need(x.isdigit() and lo <= int(x) <= hi, "a number out of range")
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(not a or (0 < len(a[0]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in a[0])), "a name")
    if name in ("member", "team", "project", "vendor"):
        need(a[0] not in kinds, "a new name")
        kinds[a[0]] = name
        if name == "project":
            number(a[1], 0, 1000)
        if name == "vendor":
            number(a[1], 1, 100)
            number(a[2], 1, 1000)
            number(a[3], 1, 365)
    elif name == "deliver":
        need(kinds.get(a[0]) == "vendor", "a vendor")
    elif name == "task":
        need(a[0] not in tasks and kinds.get(a[1]) == "member", "a new task of a member")
        tasks.add(a[0])
        number(a[2], 1, 1000)
        number(a[3], 1, 365)
    elif name == "work":
        need(a[0] in tasks, "an unknown task")
        number(a[1], 1, 1000)
    elif name == "add":
        inside = {"team": ("member", "vendor"), "project": ("member", "vendor", "team")}
        need(kinds.get(a[1]) in inside.get(kinds.get(a[0]), ()), "a group and a part for it")
        need(tuple(a) not in joined, "added twice")
        joined.add(tuple(a))
    else:
        need(name != "watch" or a[0] in kinds, "an unknown part")
        printed += 1
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
