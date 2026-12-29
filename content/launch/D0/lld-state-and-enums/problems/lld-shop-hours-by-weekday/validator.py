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
days = ("MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN")
size = {"new": 1, "holiday": 2, "open": 3, "week": 1, "wait": 3, "day": 1}
known = set()
asked = 0
for _ in range(q):
    command, *a = line().split(" ")
    need(command in size and len(a) == size[command], "a command and its words")
    if command == "day":
        need(a[0] in days, "a day")
    else:
        need(1 <= len(a[0]) <= 12 and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in a[0]), "a name")
        if command == "new":
            known.add(a[0])
        need(a[0] in known, "an unknown shop")
        need(len(a) < 2 or a[1] in days, "a day")
        need(len(a) < 3 or (a[2].isdigit() and int(a[2]) <= 23), "an hour")
    asked += command not in ("new", "holiday")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
