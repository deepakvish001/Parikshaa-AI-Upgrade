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
n, m, q = ints(3, 1)
need(n <= 10000 and m <= 30000 and q <= 30000, "a size is too large")
pat = "[A-Za-z]{1,11}"
for _ in range(n):
    t = line().split()
    need(len(t) == 2 and re.fullmatch(pat, t[0]) and -2**31 <= int(t[1]) < 2**31, "bad parcel")
b = line().split()
need(len(b) == m and all(re.fullmatch(pat, w) for w in b), "bad register")
need(len({w.lower() for w in b}) == m, "a beat town is repeated")
a = line().split()
need(len(a) == q and all(re.fullmatch(pat, w) for w in a), "bad questions")

need(AT == len(DATA), "extra lines at the end")
