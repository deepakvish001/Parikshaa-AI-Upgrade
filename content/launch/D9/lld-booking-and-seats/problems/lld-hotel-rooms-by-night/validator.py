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


q = ints(1, 1, 1000)[0]
size = {"plain": 0, "season": 3, "type": 3, "free": 3, "book": 3, "change": 3, "cancel": 1, "prices": 1}
asked = 0
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in size and len(rest) == size[name], "a command and its words")
    if name in ("type", "free", "book"):
        need(rest[0] != "" and all(c in "abcdefghijklmnopqrstuvwxyz0123456789_-" for c in rest[0]) and not rest[0].isdigit(), "a type's name")
        rest = rest[1:]
    need(all(x.isdigit() and str(int(x)) == x for x in rest), "whole numbers")
    a = [int(x) for x in rest]
    if name == "type":
        need(1 <= a[0] <= 100 and 1 <= a[1] <= 10000, "rooms or base")
    if name == "season":
        need(1 <= a[0] <= a[1] <= 365 and 1 <= a[2] <= 200, "season")
    if name in ("free", "book", "change"):
        need(1 <= a[-2] < a[-1] <= 366, "dates")
    if name in ("change", "cancel", "prices"):
        need(1 <= a[0] <= 1000, "number")
    asked += name not in ("plain", "season")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
