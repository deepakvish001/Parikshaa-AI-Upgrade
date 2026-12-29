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
most = {"use": [100, 100], "pack": [100000, 1000, 1000], "trial": [100000], "remove": [], "advise": [1000, 1000]}
for _ in range(q):
    name, *rest = line().split(" ")
    need(name in most, "a command")
    if name != "advise":
        need(rest and re.fullmatch(r"[a-z0-9_-]{1,12}", rest[0]) and rest[0] != "none", "a plan name")
        rest = rest[1:]
    need(len(rest) == len(most[name]) and all(x.isdigit() for x in rest), "the numbers of the command")
    need(all(int(x) <= m for x, m in zip(rest, most[name])), "a number out of range")

need(AT == len(DATA), "extra lines at the end")
