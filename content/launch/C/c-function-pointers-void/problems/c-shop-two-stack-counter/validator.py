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
q = ints(1, 1)[0]
need(q <= 60000, "q is too large")
for _ in range(q):
    t = line().split()
    need(t and t[0] in ("p", "b", "P", "B", "D", "E", "t"), "bad command")
    need(len(t) == {"p": 2, "b": 3}.get(t[0], 1), "wrong number of words")
    if t[0] == "p":
        need(-2**31 <= int(t[1]) < 2**31, "bad price")
    if t[0] == "b":
        need(re.fullmatch("[a-z]{1,51}", t[1]) and -2**31 <= int(t[2]) < 2**31, "bad box")

need(AT == len(DATA), "extra lines at the end")
