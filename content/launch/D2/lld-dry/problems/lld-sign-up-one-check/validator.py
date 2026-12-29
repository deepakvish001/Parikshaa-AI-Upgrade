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
size = {"new": 0, "members": 0, "nodigits": 0, "block": 1, "player": 2, "coach": 2, "guest": 2}
asked = 0
for _ in range(q):
    what, *a = line().split(" ")
    need(what in size and len(a) == size[what], "a command and its words")
    if a:
        need(1 <= len(a[0]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789" for c in a[0]), "a name")
    if len(a) == 2:
        need(a[1].isdigit() and 1 <= int(a[1]) <= 100, "a number from 1 to 100")
    asked += what not in ("new", "nodigits", "block")
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
