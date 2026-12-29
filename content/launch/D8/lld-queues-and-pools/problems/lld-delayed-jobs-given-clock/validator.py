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
q = ints(1, 1, 200)[0]
size = {"after": 1, "every": 1, "bad": 1, "nudge": 1, "chain": 2, "stop": 2, "cancel": 1, "next": 0, "tick": 1}
repeated = 0
for _ in range(q):
    kind, *a = line().split(" ")
    need(kind in size, "a command")
    if kind not in ("cancel", "next", "tick"):
        need(len(a) > 1 and re.fullmatch("[a-z]{1,8}", a[-1]) is not None, "a name")
        a.pop()
    need(len(a) == size[kind] and all(x.isdigit() and str(int(x)) == x for x in a), "the numbers")
    n = [int(x) for x in a]
    if kind in ("cancel", "stop"):
        need(1 <= n.pop() <= 400, "a ticket")
    need(all(x <= 50 for x in n), "a time")
    if kind == "every":
        repeated += 1
        need(n[0] >= 1, "a period")
need(repeated <= 5, "too many every")

need(AT == len(DATA), "extra lines at the end")
