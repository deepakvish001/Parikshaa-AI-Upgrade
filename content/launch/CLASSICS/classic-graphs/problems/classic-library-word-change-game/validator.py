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
first = line().split()
need(len(first) == 2 and first[0] != first[1], "two different words")
size = len(first[0])
need(1 <= size <= 8, "word length")
n = ints(1, 1, 2 * 10**4)[0]
words = line().split()
need(len(words) == n and len(set(words)) == n, "n different words")
for w in first + words:
    need(len(w) == size and re.fullmatch("[a-z]+", w), "bad word")

need(AT == len(DATA), "extra lines at the end")
