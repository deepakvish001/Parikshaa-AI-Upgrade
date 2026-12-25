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
w, p = ints(2, 1, 50000)
need(p <= 5000, "at most 5000 puzzles")
total = 0
for _ in range(w):
    s = line()
    need(re.fullmatch("[a-z]{1,20}", s), "a word must be 1 to 20 lowercase letters")
    total += len(s)
need(total <= 400000, "the words are too long in total")
for _ in range(p):
    s = line()
    need(re.fullmatch("[a-z]{7}", s) and len(set(s)) == 7, "a puzzle must be 7 different lowercase letters")

need(AT == len(DATA), "extra lines at the end")
