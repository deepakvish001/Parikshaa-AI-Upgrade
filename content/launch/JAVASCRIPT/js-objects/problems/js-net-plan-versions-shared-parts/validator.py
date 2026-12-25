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


import json
plan = json.loads(line())
need(isinstance(plan, dict), "the plan is an object")
q = int(line())
need(1 <= q <= 300, "q is out of range")
count = 1
for _ in range(q):
    w = line().split()
    need(w[0] in ("set", "drop", "show"), "bad request")
    need(0 <= int(w[1]) < count, "no such version")
    need(len(w) == {"set": 4, "drop": 3, "show": 2}[w[0]], "bad length")
    if w[0] != "show":
        count += 1
        need(1 <= len(w[2].split(".")) <= 8, "path too long")

need(AT == len(DATA), "extra lines at the end")
