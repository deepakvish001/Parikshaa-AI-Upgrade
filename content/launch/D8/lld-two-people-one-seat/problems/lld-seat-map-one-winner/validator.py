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
size = {"book": 3, "cancel": 3, "owner": 2, "free": 1, "block": 1, "asked": 0, "rush": 3}
halls, rushes, said = set(), 0, 0
for _ in range(q):
    name, *a = line().split(" ")
    need(all(re.fullmatch(r"[a-z0-9_-]+", x) and not x.startswith("guest") for x in a), "a name")
    if name == "hall":
        need(2 <= len(a) <= 13 and len(set(a[1:])) == len(a) - 1, "1 to 12 different seats")
        halls.add(a[0])
        continue
    need(name in size and len(a) == size[name], "a command and its words")
    need(name in ("block", "asked") or a[0] in halls, "a hall that was made")
    need(name not in ("block", "book") or a[-1] != "last", "last only cancels")
    if name == "rush":
        rushes += 1
        need(a[2].isdigit() and 2 <= int(a[2]) <= 6, "n")
    said += name != "block"
need(rushes <= 10, "at most 10 rushes")
need(said > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
