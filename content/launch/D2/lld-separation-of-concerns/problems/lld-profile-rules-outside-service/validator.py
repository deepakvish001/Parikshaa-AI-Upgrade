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
size = {"name": 2, "age": 1, "city": 1, "clear": 0, "open": 0, "check": 3, "save": 3, "stored": 0}
asked = rules = 0
word = lambda w: 1 <= len(w) <= 20 and w.isascii() and w.isalpha() and w.islower()
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "name":
        need(all(x.isdigit() for x in a) and 1 <= int(a[0]) <= int(a[1]) <= 20, "limits of a name")
    if name == "age":
        need(a[0].isdigit() and int(a[0]) <= 120, "limit of an age")
    if name == "city":
        need(word(a[0]), "a city")
    if name in ("check", "save"):
        need(word(a[0]) and word(a[2]) and a[1].isdigit() and int(a[1]) <= 120, "a profile")
    rules = 0 if name == "clear" else rules + (name in ("name", "age", "city"))
    need(rules <= 8, "too many rules")
    asked += name in ("check", "save", "stored")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
