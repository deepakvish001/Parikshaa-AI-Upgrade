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

def num(s, lo, hi):
    need(re.fullmatch("[1-9][0-9]*", s) is not None and lo <= int(s) <= hi, "bad number")

n, q = ints(2, 1, 10**6)
need(q <= 80000, "q too large")
for _ in range(q):
    w = line().split()
    need(len(w) > 0, "empty command")
    if w[0] == "CASH":
        need(len(w) == 3, "CASH")
        num(w[1], 1, n)
        num(w[2], 1, 10**9)
    elif w[0] == "SEND":
        need(len(w) == 4, "SEND")
        num(w[1], 1, n)
        num(w[2], 1, n)
        num(w[3], 1, 10**9)
    elif w[0] == "REVERSE":
        need(len(w) == 2, "REVERSE")
        num(w[1], 1, 80000)
    elif w[0] in ("MARK", "BACK", "DROP"):
        need(len(w) == 2 and re.fullmatch("[a-z]{1,6}", w[1]) is not None, "name")
    elif w[0] == "BALANCE":
        need(len(w) == 2, "BALANCE")
        num(w[1], 1, n)
    else:
        need(w == ["RICH"], "unknown command")

need(AT == len(DATA), "extra lines at the end")
