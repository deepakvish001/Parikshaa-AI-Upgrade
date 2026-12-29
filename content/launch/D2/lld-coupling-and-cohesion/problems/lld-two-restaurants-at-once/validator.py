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
size = {"menu": 0, "cashier": 0, "diary": 0, "kitchen": 3, "price": 2, "remove": 1, "ask": 1, "order": 2, "cook": 0, "cancel": 1, "waiting": 0, "due": 1, "pay": 1, "cash": 0}
made, asked = {}, 0


def number(x, hi):
    need(x.isdigit() and 1 <= int(x) <= hi, "a number out of range")


for _ in range(q):
    kind, name, *a = line().split(" ")
    need(kind in size and len(a) == size[kind], "a command and its words")
    need(all(re.fullmatch(r"[a-z0-9_-]+", x) for x in [name] + a), "words with single spaces")
    if kind in ("menu", "cashier", "diary", "kitchen"):
        need(name not in made, "a name made twice")
        if kind == "kitchen":
            need(made.get(a[0]) == "menu" and made.get(a[1]) in ("cashier", "diary"), "a menu and a till")
            number(a[2], 100)
        made[name] = kind
        continue
    owner = "menu" if kind in ("price", "remove", "ask") else "kitchen" if kind in ("order", "cook", "cancel", "waiting") else "cashier"
    need(made.get(name) == owner, "an object that was not made")
    if kind == "price":
        number(a[1], 10000)
    if kind in ("order", "cancel", "due", "pay"):
        number(a[0], 50)
    asked += kind != "price"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
