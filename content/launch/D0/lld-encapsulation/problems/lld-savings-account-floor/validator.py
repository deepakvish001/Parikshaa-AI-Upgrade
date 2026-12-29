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
size = {"open": 2, "deposit": 1, "withdraw": 1, "floor": 1, "balance": 0, "available": 0}
opened, asked = set(), 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name] + 1, "a command and its parts")
    who = rest[0]
    need(who != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in who), "a name")
    need(all(x == str(int(x)) for x in rest[1:] if x.lstrip("-").isdigit()) and all(x.lstrip("-").isdigit() for x in rest[1:]), "whole numbers")
    a = [int(x) for x in rest[1:]]
    need(all(-1000000 <= x <= 1000000 for x in a), "a number out of range")
    if name == "open":
        need(0 <= a[1] <= a[0], "the floor is above the opening")
        opened.add(who)
    else:
        need(who in opened, "an account that is not open")
        asked += 1
need(asked > 0, "nothing is asked")

need(AT == len(DATA), "extra lines at the end")
