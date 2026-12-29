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
size = {"new": 0, "wave": 3, "spawn": 3, "split": 1, "hurt": 2, "show": 1, "made": 1, "alive": 1}
asked = 0


def number(x, hi):
    need(x.isdigit() and 1 <= int(x) <= hi, "a number out of range")


for _ in range(q):
    name, *a = line().split(" ")
    need(name in size and len(a) == size[name], "a command and its words")
    need(all(re.fullmatch("[a-z0-9_-]{1,12}", x) for x in a), "a word")
    if name == "wave":
        number(a[1], 1000)
        number(a[2], 1000)
    if name == "spawn":
        need(a[1] in ("fast", "weak", "named"), "a change")
        if a[1] != "named":
            number(a[2], 1000)
    if name in ("split", "hurt", "show"):
        number(a[0], 2000)
    if name == "hurt":
        number(a[1], 1000)
    asked += name not in ("new", "hurt")
need(asked > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
