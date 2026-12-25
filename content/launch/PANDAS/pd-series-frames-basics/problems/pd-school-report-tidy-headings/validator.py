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
t, = ints(1, 1)
need(t <= 200, "t is too large")
total = 0
name = r"[a-z_]{1,12}"
for _ in range(t):
    n, r, d = ints(3, 0)
    total += n
    need(n >= 1 and total <= 2000 and r <= 6 and d <= 6, "bad counts")
    pairs = {}
    for _ in range(r):
        old, new = line().split()
        need(old not in pairs and re.fullmatch(name, old) and re.fullmatch(name, new), "bad pair")
        pairs[old] = new
    drops = line().split()
    need(len(drops) == d and all(re.fullmatch(name, x) for x in drops), "bad drop list")
    head = line().split(",")
    new = [pairs.get(x, x) for x in head]
    need(1 <= len(head) <= 6 and len(set(head)) == len(head) and len(set(new)) == len(new), "bad heading")
    need(any(x not in drops for x in new), "nothing left")
    for _ in range(n):
        row = line().split(",")
        need(len(row) == len(head) and all(re.fullmatch(r"[0-9]{1,4}|[A-Za-z]+", v) for v in row), "bad row")

need(AT == len(DATA), "extra lines at the end")
