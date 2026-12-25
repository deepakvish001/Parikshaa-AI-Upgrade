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


def raw():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    return DATA[AT - 1]


t, = ints(1, 1, 300)
total = 0
ok = r"[A-Za-z0-9 .+()?#-]+"
for _ in range(t):
    n, = ints(1, 0, 8000)
    total += n
    q = raw()
    need(re.fullmatch(ok, q) and len(q) <= 10 and q == q.strip(), "bad query")
    for _ in range(n):
        row = raw()
        need(len(row) >= 3 and row[0] == "|" and row[-1] == "|", "bad title line")
        body = row[1:-1]
        core = body.strip(" ")
        need(re.fullmatch(ok, core) and len(core) <= 40, "bad title")
        need(len(body) - len(body.lstrip(" ")) <= 4 and len(body) - len(body.rstrip(" ")) <= 4, "too many spaces")
need(total <= 8000, "too many titles")

need(AT == len(DATA), "extra lines at the end")
