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


q = ints(1, 1, 2000)[0]
size = {"thermo": 2, "plug": 1, "light": 1, "fan": 1, "attach": 1, "press": 1, "alloff": 0, "on": 1, "off": 1, "dim": 2, "read": 1, "state": 1, "roles": 1, "calls": 1}
home, asked = {}, 0
for _ in range(q):
    what, *rest = line().split(" ")
    need(what in size and len(rest) == size[what], "a command and its words")
    if what in ("thermo", "dim"):
        need(rest[1].isdigit() and int(rest[1]) <= (60 if what == "thermo" else 100), "degrees or level")
    if what == "press":
        need(rest[0].isdigit() and int(rest[0]) <= 2000, "button")
    elif what != "alloff":
        need(1 <= len(rest[0]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in rest[0]), "a name")
    if what in ("thermo", "plug", "light", "fan"):
        home[rest[0]] = what
        continue
    asked += 1
    if what not in ("press", "alloff"):
        need(rest[0] in home, "the device has not been made")
        need(what != "calls" or home[rest[0]] == "fan", "calls needs a fan")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
