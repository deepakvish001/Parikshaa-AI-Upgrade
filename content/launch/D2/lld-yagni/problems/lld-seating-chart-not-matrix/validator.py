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
size = {"hall": 3, "seat": 4, "where": 2, "leave": 2, "row": 2}
good = set("abcdefghijklmnopqrstuvwxyz0123456789_-")
halls = set()
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(1 <= len(a[0]) <= 12 and set(a[0]) <= good, "an id")
    if name in ("seat", "where", "leave"):
        need(1 <= len(a[1]) <= 12 and set(a[1]) <= good, "a name")
    numbers = {"hall": a[1:], "seat": a[2:], "row": a[1:]}.get(name, [])
    most = 1000000 if name == "hall" else 1000001
    need(all(x.isdigit() and 1 <= int(x) <= most for x in numbers), "a number out of range")
    if name == "hall":
        halls.add(a[0])
    else:
        need(a[0] in halls, "an unknown hall")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
