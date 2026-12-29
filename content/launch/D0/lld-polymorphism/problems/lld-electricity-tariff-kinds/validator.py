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
size = {"slab": 3, "flat": 2, "night": 2, "solar": 2}
tariffs, meters, asked = set(), set(), 0
for _ in range(q):
    name, *a = line().split(" ")
    need(a and a[0] and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in a[0]), "a name")
    who, a = a[0], a[1:]
    if name in size or name == "use":
        need(len(a) == size.get(name, 2) and all(x.isdigit() and str(int(x)) == x for x in a), "the numbers of the command")
        n = [int(x) for x in a]
    if name in size:
        need(all(1 <= x <= 5000 for x in n), "a rate or a limit out of range")
        need(who not in tariffs, "a new name for a tariff")
        tariffs.add(who)
    elif name == "meter":
        need(who not in meters and len(a) == 1 and a[0] in tariffs, "a new meter with a known tariff")
        meters.add(who)
    else:
        need(who in meters, "a known meter")
        if name == "use":
            need(all(x <= 1000 for x in n), "units out of range")
        elif name == "switch":
            need(len(a) == 1 and a[0] in tariffs, "a known tariff")
        else:
            need(name == "due" and not a, "a command")
            asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
