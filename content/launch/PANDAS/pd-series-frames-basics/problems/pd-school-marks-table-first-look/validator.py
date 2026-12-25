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
for _ in range(t):
    n, k = ints(2, 1)
    total += n
    need(total <= 3000 and k <= 100, "too many rows or k too large")
    head = line().split(",")
    need(1 <= len(head) <= 6 and len(set(head)) == len(head), "bad heading")
    for _ in range(n):
        row = line().split(",")
        need(len(row) == len(head) and all(re.fullmatch(r"[0-9]+(\.[0-9]+)?|[A-Za-z]+", v) for v in row), "bad row")

need(AT == len(DATA), "extra lines at the end")
