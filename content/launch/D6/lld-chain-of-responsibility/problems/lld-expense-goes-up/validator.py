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
order, officers, asked = {}, set(), 0
for _ in range(q):
    word, *rest = line().split(" ")
    need(word in ("officer", "board", "next", "away", "back", "claim", "signed"), "a command")
    need(len(rest) == (1 if word in ("away", "back", "signed") else 2), "its words")
    name = rest[0]
    need(re.fullmatch(r"[a-z0-9_-]{1,12}", name) is not None, "a name")
    if word in ("officer", "board"):
        need(name not in order and name != "nobody", "a new name")
        order[name] = len(order)
        if word == "officer":
            officers.add(name)
    else:
        need(name in officers, "a known officer")
    if word == "next":
        need(rest[1] in order and order[rest[1]] > order[name], "the one above was made later")
    elif len(rest) == 2:
        need(rest[1].isdigit() and str(int(rest[1])) == rest[1], "a number")
        lo, hi = (2, 1000) if word == "board" else (1, 1000000)
        need(lo <= int(rest[1]) <= hi, "a number out of range")
    asked += word in ("claim", "signed")
need(len(order) <= 100, "at most 100 officers and boards")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
