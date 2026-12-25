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


import string
words = []
for _ in range(4):
    w = line()
    need(len(w) > 0 and all(c in string.ascii_lowercase for c in w), "lowercase letters only")
    words.append(w)
a, b, x, y = words
need(len(a) <= 2000 and len(b) <= 2000, "a word is too long")
need(len(x) == len(set(x)) and len(y) == len(set(y)), "keys repeat")
need(a not in b and b not in a, "one word is part of the other")

need(AT == len(DATA), "extra lines at the end")
