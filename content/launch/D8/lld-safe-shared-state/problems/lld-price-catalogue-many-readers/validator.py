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
q = ints(1, 1, 300)[0]
size = {"put": 2, "price": 1, "or": 2, "under": 1, "up": 1, "snap": 0, "old": 0, "wipe": 0, "break": 0, "together": 1, "mid": 1, "clash": 2, "hold": 2}
names, said = set(), 0
for _ in range(q):
    op, *a = line().split(" ")
    need(op in size and len(a) == size[op], "a command and its words")
    said += op != "snap"
    if op in ("put", "price", "or", "clash", "hold"):
        need(re.fullmatch(r"[a-z0-9_-]+", a[0]), "a name")
        names.add(a[0])
        a = a[1:]
    need(all(x.isdigit() and 1 <= int(x) <= 1000 for x in a), "a number in range")
    need(op != "together" or 2 <= int(a[0]) <= 8, "k")
need(said > 0 and len(names) <= 20, "something is printed, and at most 20 names")

need(AT == len(DATA), "extra lines at the end")
