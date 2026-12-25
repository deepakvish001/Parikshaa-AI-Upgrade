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
    n, a, b, p, q, x = ints(6, 0)
    total += n
    need(n >= 1 and total <= 3000 and 1 <= p <= q <= n, "bad counts")
    need(line() == "token,name,amount", "bad heading")
    tokens = []
    for _ in range(n):
        m = re.fullmatch(r"([0-9]+),[A-Za-z]{1,10},([0-9]+)", line())
        need(m is not None and int(m.group(1)) <= 100000 and int(m.group(2)) <= 100000, "bad row")
        tokens.append(int(m.group(1)))
    need(len(set(tokens)) == n, "tokens repeat")
    need(a in tokens and b in tokens and x in tokens and tokens.index(a) <= tokens.index(b), "bad question")

need(AT == len(DATA), "extra lines at the end")
