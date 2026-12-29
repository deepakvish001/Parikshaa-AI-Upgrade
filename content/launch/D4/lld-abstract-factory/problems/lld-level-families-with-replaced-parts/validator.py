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
size = {"kit": 0, "replace": 3, "restore": 2, "room": 1, "use": 1, "look": 0, "hit": 1, "coins": 0}
extra = {"forest": 1, "snow": 1, "level": 2, "own": 3}
kits, rooms, asked = [], 0, 0
def number(word, hi):
    need(re.fullmatch("[1-9][0-9]*", word) and int(word) <= hi, "a number out of range")
    return int(word)
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size, "a command")
    if name == "kit":
        need(a and a[0] in extra and len(a) == extra[a[0]], "a kind of kit")
        if a[0] == "level":
            number(a[1], len(kits))
        elif a[0] == "own":
            need(re.fullmatch("[a-z]{1,8}", a[1]), "a word")
            number(a[2], 100)
        kits.append(a[0])
        need(len(kits) <= 60, "too many kits")
        continue
    need(len(a) == size[name], "the words of a command")
    if name in ("replace", "restore"):
        k = number(a[0], len(kits))
        need(kits[k - 1] == "level" and a[1] in ("enemy", "ground", "prize"), "a part of a level")
        if name == "replace":
            number(a[2], k - 1)
    elif name == "room":
        number(a[0], len(kits))
        rooms += 1
    elif name == "use":
        number(a[0], rooms)
    else:
        need(rooms > 0, "no room is open")
        if name == "hit":
            number(a[0], 100)
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
