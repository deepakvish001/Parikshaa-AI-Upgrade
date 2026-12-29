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
size = {"set": 2, "get": 1, "hold": 0, "held": 1, "spoil": 1, "race": 2, "peek": 2}
said = 0
for _ in range(q):
    op, *a = line().split(" ")
    need(op in size and len(a) == size[op], "a command and its words")
    said += op != "hold"
    if a:
        need(re.fullmatch(r"[a-z0-9_-]+", a[0]), "a key")
    if len(a) == 2:
        need(a[1].isdigit() and 0 <= int(a[1]) <= 100000, "a value in range")
        need(op != "race" or 2 <= int(a[1]) <= 8, "k")
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
