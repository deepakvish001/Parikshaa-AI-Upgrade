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
form = {"pc": "wss", "cpu": "wnw", "ram": "wn", "fan": "wn", "speed": "wn", "remove": "w", "need": "", "count": "w", "names": ""}
made, printed = set(), 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in form and len(a) == 1 + len(form[name]), "a command and its words")
    c, a = a[0], a[1:]
    need(re.fullmatch("[a-z0-9_-]{1,20}", c), "the computer's name")
    if name == "pc":
        made.add(c)
        need(a[1].isdigit() and int(a[1]) <= 20 and a[2].isdigit() and 1 <= int(a[2]) <= 100000, "slots or supply")
    need(c in made, "a computer that was not made")
    for x, f in zip(a, form[name]):
        need(f != "w" or re.fullmatch("[a-z0-9_-]{1,20}", x), "a name")
        need(f != "n" or (x.isdigit() and 1 <= int(x) <= 1000), "watts")
    printed += name not in ("pc", "speed")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
