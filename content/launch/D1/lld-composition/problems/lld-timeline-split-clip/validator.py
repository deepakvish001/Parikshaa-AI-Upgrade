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
form = {"steady": "wben", "fade": "wbens", "blink": "wben", "raise": "wn", "open": "w", "clip": "wn", "put": "ww",
        "split": "wsw", "boost": "wn", "remove": "w", "level": "t", "clips": "", "effects": "w"}
top = {"b": (0, 999), "e": (1, 1000), "n": (1, 1000), "s": (0, 1000), "t": (0, 1000000)}
made, printed = set(), 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in form and len(a) == len(form[name]), "a command and its words")
    for x, f in zip(a, form[name]):
        if f == "w":
            need(re.fullmatch("[a-z][a-z0-9_-]{0,19}", x), "a name")
        else:
            need(x.isdigit() and top[f][0] <= int(x) <= top[f][1], "a number out of range")
    if name in ("steady", "fade", "blink"):
        need(int(a[1]) < int(a[2]), "begin before end")
        need(name != "fade" or int(a[4]) <= 100, "step")
        made.add(a[0])
    need(name != "raise" or a[0] in made, "an effect that was not made")
    need(name != "put" or a[1] in made, "an effect that was not made")
    printed += name not in ("steady", "fade", "blink", "raise", "open")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
