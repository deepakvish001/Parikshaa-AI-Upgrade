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


import re
q = ints(1, 2, 300)[0]
names = []
for i in range(q):
    op, *a = line().split(" ")
    need(i > 0 or op == "board", "the first command is board")
    if op == "board":
        need(1 <= len(a) <= 6 and len(set(a)) == len(a) and all(re.fullmatch(r"[a-z0-9_-]+", x) for x in a), "1 to 6 different names")
        names = a
        need(i < q - 1, "a board that is not used")
        continue
    size = {"value": 1, "take": 1, "add": 3, "race": 3, "cross": 2, "pair": 2}
    need(op in size and len(a) == size[op], "a command and its words")
    need(re.fullmatch(r"[a-z0-9_-]+", a[0]), "a name")
    if op in ("race", "cross", "pair"):
        need(a[0] in names, "a counter of the board")
    if op == "pair":
        need(a[1] in names and a[1] != a[0], "two counters of the board")
        continue
    need(all(x.isdigit() and 1 <= int(x) <= 100000 for x in a[1:]), "numbers in range")
    need(op != "race" or 2 <= int(a[1]) <= 8, "k")

need(AT == len(DATA), "extra lines at the end")
