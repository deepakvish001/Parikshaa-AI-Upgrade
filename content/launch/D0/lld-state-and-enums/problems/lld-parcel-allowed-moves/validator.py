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


q = ints(1, 2, 2000)[0]
known = set()
asked = 0
for _ in range(q):
    command, *a = line().split(" ")
    need(command in ("new", "move", "status", "next", "closed"), "a command")
    need(len(a) == (2 if command == "move" else 1), "the number of words")
    need(1 <= len(a[0]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in a[0]), "a name")
    if command == "new":
        known.add(a[0])
    need(a[0] in known, "an unknown parcel")
    if command == "move":
        need(a[1] in ("BOOKED", "PICKED", "HUB", "OUT", "DELIVERED", "RETURNED", "CANCELLED"), "a status")
    asked += command != "new"
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
