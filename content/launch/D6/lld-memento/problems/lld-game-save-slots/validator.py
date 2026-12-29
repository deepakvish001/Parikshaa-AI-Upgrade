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


q, limit = ints(2, 1, 2000)
need(limit <= 10, "limit")
size = {"earn": 1, "pick": 1, "drop": 1, "lap": 0, "fresh": 0, "hero": 0, "race": 0, "use": 1, "save": 1, "load": 1, "lock": 1, "unlock": 1, "slots": 0}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "earn":
        need(a[0].isdigit() and 1 <= int(a[0]) <= 1000, "amount")
    elif name == "use":
        need(a[0] in ("hero", "race"), "hero or race")
    elif a:
        need(1 <= len(a[0]) <= 10 and all("a" <= c <= "z" for c in a[0]), "a word of 1 to 10 letters")
    asked += name not in ("earn", "pick", "lap", "fresh", "use")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
