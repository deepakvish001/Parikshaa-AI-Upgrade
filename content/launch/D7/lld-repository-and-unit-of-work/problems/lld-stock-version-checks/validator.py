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
form = {"add": "wn", "show": "w", "open": "ww", "save": "wn", "busy": "tn", "tries": "t", "take": "wp", "double": "w", "calls": ""}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in form and len(rest) == len(form[name]), "a command and its words")
    for kind, x in zip(form[name], rest):
        if kind == "w":
            need(re.fullmatch("[a-z0-9_-]{1,12}", x), "a name")
        else:
            need(re.fullmatch("[0-9]{1,7}", x), "a number")
            low, high = {"n": (0, 1000000), "p": (1, 1000000), "t": (1, 20)}[kind]
            need(low <= int(x) <= high, "a number out of range")
    asked += name not in ("busy", "tries")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
