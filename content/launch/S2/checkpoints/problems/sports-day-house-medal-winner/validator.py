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
n = ints(1, 1, 1000)[0]
seen = set()
for _ in range(n):
    p = line().split()
    need(len(p) == 4 and re.fullmatch("[a-z]{1,10}", p[0]) and p[0] not in seen, "a new name and three counts")
    seen.add(p[0])
    need(all(re.fullmatch("[0-9]+", x) and int(x) <= 100 for x in p[1:]), "counts are 0 to 100")

need(AT == len(DATA), "extra lines at the end")
