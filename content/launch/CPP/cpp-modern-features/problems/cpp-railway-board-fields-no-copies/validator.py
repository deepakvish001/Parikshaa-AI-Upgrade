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
q = ints(1, 1, 2000)[0]
count = 0
total = 0
for _ in range(q):
    t = line().split()
    if t[0] == "add":
        need(len(t) == 2 and re.fullmatch(r"[A-Za-z0-9_|\-]{1,300}", t[1]), "text")
        count += 1
        total += len(t[1])
        continue
    need(t[0] in ("show", "same"), "command")
    need(len(t) == (3 if t[0] == "show" else 5), "args")
    for i in range(1, len(t), 2):
        need(1 <= int(t[i]) <= count and 1 <= int(t[i + 1]) <= 400, "numbers")
need(total <= 200000, "total")

need(AT == len(DATA), "extra lines at the end")
