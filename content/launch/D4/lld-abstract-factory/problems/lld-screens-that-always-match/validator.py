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
used, cur, asked = [], -1, 0
for _ in range(q):
    name, *rest = line().split(" ")
    size = {"open": 1, "use": 1, "button": 1, "item": 1, "press": 1, "menu": 0, "show": 0, "made": 0}
    need(name in size and len(rest) == size[name], "a command and its word")
    need(used or name == "open", "the first command is open")
    if name == "open":
        need(rest[0] in ("light", "dark", "paper"), "theme")
        used.append(0)
        cur = len(used) - 1
    elif name == "use":
        need(rest[0].isdigit() and 1 <= int(rest[0]) <= len(used), "an open screen")
        cur = int(rest[0]) - 1
    elif rest:
        need(re.fullmatch("[a-z0-9]{1,8}", rest[0]), "a word")
    if name in ("button", "menu", "item"):
        used[cur] += 1
        need(used[cur] <= 60, "too much on one screen")
    asked += name in ("item", "press", "show", "made")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
