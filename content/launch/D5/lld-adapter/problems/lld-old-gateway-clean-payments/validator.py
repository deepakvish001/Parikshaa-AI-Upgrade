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
form = {"shop": 1, "pay": 2, "busy": 1, "fault": 0, "collected": 0, "log": 0}
top = {"shop": (0, 1000000), "pay": (0, 200000), "busy": (1, 5)}
have, printed = set(), 0
for _ in range(q):
    parts = line().split(" ")
    name, rest = parts[0], parts[2:]
    need(name in form and len(parts) >= 2 and len(rest) == form[name], "a command and its words")
    need(all(re.fullmatch(r"[a-z0-9_-]{1,12}", w) for w in parts[1:]), "a word of the wrong form")
    if name == "shop":
        have.add(parts[1])
    need(parts[1] in have, "a shop that was never made")
    if name in top:
        need(rest[-1].isdigit() and str(int(rest[-1])) == rest[-1], "a number")
        need(top[name][0] <= int(rest[-1]) <= top[name][1], "a number out of range")
    printed += name in ("pay", "collected", "log")
need(printed > 0, "nothing is printed")

need(AT == len(DATA), "extra lines at the end")
