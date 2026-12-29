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
size = {"player": 1, "team": 2, "sign": 2, "release": 2, "score": 2, "where": 1, "scored": 1, "players": 1, "goals": 1, "disband": 1}
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(1 <= len(x) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in x) for x in a), "a name")
    need(name != "team" or (a[1].isdigit() and 1 <= int(a[1]) <= 50), "places")
    need(name != "score" or (a[1].isdigit() and 1 <= int(a[1]) <= 100), "goals")
    asked += name in ("where", "scored", "players", "goals")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
