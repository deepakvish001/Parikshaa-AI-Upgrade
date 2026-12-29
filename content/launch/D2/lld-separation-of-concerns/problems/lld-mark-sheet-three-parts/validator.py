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
made = asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in ("row", "made", "long", "short", "board"), "a command")
    if name in ("row", "made"):
        need(2 <= len(rest) <= 9 and rest[0].isalnum() and rest[0].islower(), "a name and its marks")
        need(all(x.isdigit() and int(x) <= 100 and str(int(x)) == x for x in rest[1:]), "a mark")
        made += 1
    else:
        need(len(rest) == 1 and rest[0].isdigit() and 1 <= int(rest[0]) <= made, "a sheet number")
        asked += 1
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
