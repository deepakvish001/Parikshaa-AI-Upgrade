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

def name(s):
    need(re.fullmatch("[a-z]{1,8}", s) is not None, "bad name")

def num(s, lo, hi):
    need(re.fullmatch("[1-9][0-9]*", s) is not None and lo <= int(s) <= hi, "bad number")

q = ints(1, 1, 30000)[0]
added = set()
for _ in range(q):
    w = line().split()
    need(len(w) > 0, "empty command")
    if w[0] == "ADD":
        need(len(w) == 2, "ADD")
        name(w[1])
        added.add(w[1])
    elif w[0] == "BILL":
        need(len(w) >= 5, "BILL")
        name(w[1])
        num(w[2], 1, 10**9)
        num(w[3], 1, 6)
        need(len(w) == 4 + int(w[3]), "BILL count")
        for s in w[4:]:
            name(s)
    elif w[0] == "CANCEL":
        need(len(w) == 2, "CANCEL")
        num(w[1], 1, 30000)
    elif w[0] == "PAY":
        need(len(w) == 4, "PAY")
        name(w[1])
        name(w[2])
        num(w[3], 1, 10**9)
    elif w[0] == "BALANCE":
        need(len(w) == 2, "BALANCE")
        name(w[1])
    else:
        need(w == ["TOP"], "unknown command")
need(len(added) <= 100, "too many members")

need(AT == len(DATA), "extra lines at the end")
