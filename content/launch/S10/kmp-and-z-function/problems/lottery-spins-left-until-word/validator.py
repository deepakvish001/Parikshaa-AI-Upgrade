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
k = ints(1, 1, 26)[0]
w = line()
h = line()
ok = "[" + "".join(chr(97 + i) for i in range(k)) + "]"
need(re.fullmatch(ok + "{1,100000}", w) is not None, "w must use the first k letters")
need(h == "-" or re.fullmatch(ok + "{1,100000}", h) is not None, "h is - or uses the first k letters")

need(AT == len(DATA), "extra lines at the end")
