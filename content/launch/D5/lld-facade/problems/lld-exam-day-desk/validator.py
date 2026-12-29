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
asked = 0


def number(w, lo, hi):
    need(w.isdigit() and lo <= int(w) <= hi, "a number out of range")


for i in range(q):
    p = line().split(" ")
    need(i > 0 or p[0] == "hall", "the first command is a hall")
    need(p[0] in ("hall", "student", "owes", "office", "arrive", "group", "leave", "free"), "an unknown command")
    size = {"hall": 2, "student": 3, "owes": 3, "office": 2, "arrive": 3, "leave": 3, "free": 1}
    if p[0] == "group":
        need(3 <= len(p) <= 10 and len(set(p[2:])) == len(p) - 2, "a group of 1 to 8 different roll numbers")
    else:
        need(len(p) == size[p[0]], "the parts of a command")
    if p[0] == "hall":
        number(p[1], 1, 100)
    elif p[0] in ("student", "owes"):
        number(p[1], 1, 999)
        number(p[2], 1 if p[0] == "student" else 0, 12 if p[0] == "student" else 10000)
    elif p[0] == "office":
        number(p[1], 1, 999)
    elif p[0] != "free":
        need(p[1] in ("a", "b"), "a desk")
        for r in p[2:]:
            number(r, 1, 999)
    asked += p[0] in ("arrive", "group", "leave", "free")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
