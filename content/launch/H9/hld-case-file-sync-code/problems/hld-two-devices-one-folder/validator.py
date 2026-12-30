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
q = ints(1, 1, 900)[0]
for _ in range(q):
    w = line().split(" ")
    need(len(w) == {"edit": 4, "del": 3, "sync": 2, "cut": 2}.get(w[0], 0), "a wrong command")
    need(w[1] in ("L1", "L2", "L3", "L4"), "a laptop is L1 to L4")
    if len(w) > 2:
        need(re.fullmatch("[a-z0-9~L]{1,40}", w[2]) is not None, "a wrong file name")
    if len(w) == 4:
        b = w[3].split(",")
        need(len(b) <= 8 and all(re.fullmatch("[a-z0-9]{1,4}", x) for x in b), "wrong blocks")

need(AT == len(DATA), "extra lines at the end")
