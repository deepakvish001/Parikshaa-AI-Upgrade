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
t = ints(1, 1, 100)[0]
total = 0
for _ in range(t):
    need(AT < len(DATA), "a line is missing")
    s = DATA[AT]
    AT += 1
    total += len(s)
    need(s and s == s.strip(" ") and re.fullmatch(r"[a-z0-9;, ]+", s), "a bad record")
    for e in s.split(";"):
        f = e.replace(",", " ").split()
        need(all(len(x) <= 10 for x in f), "a long field")
        if len(f) == 3:
            need(f[0].isalpha() and all(x.isdigit() and 1 <= int(x) <= 1000 for x in f[1:]), "a bad entry")
need(total <= 600000, "the records are too long")

need(AT == len(DATA), "extra lines at the end")
