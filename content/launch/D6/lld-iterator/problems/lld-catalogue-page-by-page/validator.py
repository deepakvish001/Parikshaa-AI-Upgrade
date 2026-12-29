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
size = {"open": 1, "put": 1, "drop": 1, "walk": 2, "peek": 1, "next": 2, "resume": 1, "asked": 0}
on, asked = set(), 0
def number(x, hi):
    need(x.isdigit() and 1 <= int(x) <= hi, "a number out of range")
for i in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(i > 0 or name == "open", "open comes first")
    need(all(1 <= len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in x) for x in a), "a name")
    if name == "open":
        number(a[0], 50)
        on.clear()
    elif name in ("put", "drop"):
        need(a[0] not in ("end", "changed"), "a reserved word")
    elif name == "walk":
        number(a[1], 2000)
        on.add(a[0])
    else:
        need(name == "asked" or a[0] in on, "no such walk")
        if name == "next":
            number(a[1], 20)
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
