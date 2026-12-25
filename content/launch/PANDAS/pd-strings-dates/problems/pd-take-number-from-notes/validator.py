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
t, = ints(1, 1, 300)
total = 0
for _ in range(t):
    row = line().split(" ")
    need(row[0].isdigit(), "bad count")
    n = int(row[0])
    total += n
    words = row[1:]
    need(len(words) == n, "wrong number of names")
    for w in words:
        need(re.fullmatch(r"[A-Za-z0-9_]{1,30}", w), "bad name")
        hits = re.findall(r"TK([0-9]+)", w)
        need(len(hits) <= 1 and all(len(h) <= 4 for h in hits), "bad take number")
need(total <= 20000, "too many names")

need(AT == len(DATA), "extra lines at the end")
