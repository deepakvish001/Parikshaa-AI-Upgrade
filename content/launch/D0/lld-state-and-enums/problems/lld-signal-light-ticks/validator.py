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
    need(command in ("new", "tick", "jump", "show"), "a command")
    need(len(a) == {"new": 4, "tick": 2, "jump": 2, "show": 1}[command], "the number of words")
    need(1 <= len(a[0]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in a[0]), "a name")
    if command == "new":
        need(all(x.isdigit() and 1 <= int(x) <= 60 for x in a[1:]), "ticks out of range")
        known.add(a[0])
    need(a[0] in known, "a crossing without a signal")
    if command == "tick":
        need(a[1].isdigit() and 1 <= int(a[1]) <= 100, "times out of range")
    if command == "jump":
        need(a[1] in ("RED", "GREEN", "YELLOW"), "a colour")
    asked += command == "show"
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
