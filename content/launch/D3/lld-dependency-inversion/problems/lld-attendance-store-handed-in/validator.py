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
size = {"open": 2, "share": 2, "present": 2, "mark": 3, "put": 3, "absent": 3}
known = set()
asked = 0
for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(1 <= len(a[0]) <= 10 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in a[0]), "a name")
    if name == "open":
        need(a[1] in ("memory", "book"), "a kind of store")
        known.add(a[0])
        continue
    if name == "share":
        need(a[1] in known, "an open app")
        known.add(a[0])
        continue
    need(a[0] in known, "an open app")
    need(all(x.isdigit() for x in a[1:]), "numbers")
    need(1 <= int(a[1]) <= 31, "day")
    need(len(a) < 3 or 1 <= int(a[2]) <= 200, "roll or size")
    asked += name != "put"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
