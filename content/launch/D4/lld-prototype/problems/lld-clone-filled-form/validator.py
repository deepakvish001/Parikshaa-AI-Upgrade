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
q = ints(1, 1, 2000)[0]
size = {"fill": 1, "clone": 1, "name": 2, "grade": 2, "text": 1, "move": 2, "asked": 0}
made = asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(re.fullmatch("[a-z0-9_-]{1,12}", x) for x in a), "a word")
    if name in ("clone", "name", "grade", "text"):
        need(a[0].isdigit() and 1 <= int(a[0]) <= made, "a form that exists")
    need(name != "grade" or (a[1].isdigit() and int(a[1]) <= 12), "grade")
    made += name in ("fill", "clone")
    asked += name in ("text", "asked")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
