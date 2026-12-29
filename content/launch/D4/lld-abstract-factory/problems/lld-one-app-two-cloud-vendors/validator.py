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
size = {"cloud": 2, "app": 1, "use": 1, "place": 2, "work": 0, "names": 0, "used": 0}
clouds = apps = asked = 0
word = "[a-z0-9_-]{1,12}"
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    if name == "cloud":
        need(a[0] in ("nimbus", "stratus", "own") and re.fullmatch(word, a[1]), "a vendor and a name")
        clouds += 1
    elif name == "app":
        need(clouds > 0 and re.fullmatch(word, a[0]), "an app on a cloud")
        apps += 1
        need(apps <= 100, "too many apps")
    else:
        need(apps > 0, "no app yet")
        if name == "use":
            need(re.fullmatch("[1-9][0-9]*", a[0]) and int(a[0]) <= apps, "an app that exists")
        elif name == "place":
            need(re.fullmatch(word, a[0]), "a buyer")
            need(re.fullmatch("[1-9][0-9]*", a[1]) and int(a[1]) <= 400, "size")
        asked += name != "use"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
