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
size = {"plane": 3, "drone": 3, "land": 1, "divert": 1, "leave": 1, "burn": 2, "raise": 2, "state": 1, "list": 1}
ok = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
kind, prints = {}, 0
for _ in range(q):
    c, *a = line().split(" ")
    need(c in size and len(a) == size[c], "a command and its words")
    if len(a) > 1:
        need(a[1].isdigit() and int(a[1]) <= 200, "a number from 0 to 200")
    prints += c not in ("plane", "drone", "burn", "raise")
    if c in ("plane", "drone"):
        need(a[0] not in kind and a[2] in ("north", "south"), "a new name and a tower")
        need(1 <= len(a[0]) <= 12 and set(a[0]) <= ok, "a name")
        kind[a[0]] = c
    elif c == "list":
        need(a[0] in ("north", "south"), "a tower")
    else:
        need(a[0] in kind, "an unknown aircraft")
        need(c in ("land", "divert") or kind[a[0]] == ("drone" if c == "raise" else "plane"), "not for this kind")
need(prints > 0, "nothing is printed")
need(len(kind) <= 200, "too many aircraft")

need(AT == len(DATA), "extra lines at the end")
