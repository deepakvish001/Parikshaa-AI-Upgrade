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
q = ints(1, 1, 1000)[0]
size = {"drive": "w", "pass": "m", "space": "ww", "folder": "www", "file": "www", "share": "wwwR", "move": "www",
        "remove": "ww", "can": "wwr", "names": "ww", "link": "wwrm", "cut": "ww", "bylink": "wwr"}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == len(size[name]), "a command and its words")
    for x, form in zip(a, size[name]):
        if form == "m":
            need(re.fullmatch("[1-9][0-9]{0,3}", x) and int(x) <= 1000, "minutes")
        elif form == "w":
            need(re.fullmatch("[a-z0-9_-]{1,12}", x), "a name")
        else:
            need(x in ("read", "write") or (form == "R" and x == "none"), "a right")
    asked += name not in ("drive", "pass")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
