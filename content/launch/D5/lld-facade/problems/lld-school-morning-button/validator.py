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
rooms = {}
starts = 0
for _ in range(q):
    p = line().split(" ")
    need(len(p) == (3 if p[0] in ("school", "hand") else 2), "the parts of a command")
    name = p[1]
    need(1 <= len(name) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in name), "name")
    need(len(p) == 2 or p[2].isdigit(), "a number")
    if p[0] == "school":
        need(1 <= int(p[2]) <= 20, "rooms")
        rooms[name] = int(p[2])
        continue
    need(p[0] in ("start", "guard", "hand", "night"), "an unknown command")
    need(name in rooms, "a school that was not made")
    need(p[0] != "hand" or 1 <= int(p[2]) <= rooms[name], "room")
    starts += p[0] == "start"
need(starts > 0, "no start")

need(AT == len(DATA), "extra lines at the end")
