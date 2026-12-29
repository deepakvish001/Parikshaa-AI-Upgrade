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
size = {"hostel": 6, "room": 1, "floor": 2, "mess": 2, "fine": 1}
made, asked = set(), 0
for _ in range(q):
    kind, name, *rest = line().split(" ")
    need(kind in size and len(rest) == size[kind] and all(x.isdigit() for x in rest), "a command and its numbers")
    need(re.fullmatch(r"[a-z0-9_-]+", name) is not None, "a name")
    a = [int(x) for x in rest]
    if kind == "hostel":
        need(1 <= a[0] <= 100 and 1 <= a[1] <= 1000 and a[2] <= a[1] and 1 <= a[3] <= 31, "rooms or mess")
        need(1 <= a[4] <= 100 and 1 <= a[5] <= 10000, "fine")
        made.add(name)
        continue
    need(name in made, "a hostel that was not made")
    need(kind not in ("room", "floor") or all(1 <= x <= 5000 for x in a), "a room")
    need(kind != "mess" or a[1] <= a[0] <= 31, "days of the mess")
    need(kind != "fine" or a[0] <= 1000, "days of the fine")
    asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
