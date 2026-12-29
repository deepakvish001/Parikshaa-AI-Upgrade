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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"size", "rows", "arrivals"}, "size, rows and arrivals")
    need(1 <= c["size"] <= 50 and len(c["rows"]) <= 300, "size or rows out of range")
    need(len(c["arrivals"]) <= 60 and all(len(a) <= 30 for a in c["arrivals"]), "arrivals out of range")
    nos = [r["no"] for r in c["rows"]] + [r["no"] for a in c["arrivals"] for r in a]
    need(len(nos) == len(set(nos)), "no two records have the same no")

need(AT == len(DATA), "extra lines at the end")
