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
    need(set(c) == {"request", "fresh", "answers"}, "request, fresh and answers")
    r = c["request"]
    need(set(r) == {"path", "headers", "needs"} and len(r["needs"]) <= 12, "path, headers, needs up to 12")
    need(all(isinstance(v, str) and len(v) <= 80 for v in r["headers"].values()), "header values up to 80 characters")
    need(len({k.lower() for k in r["headers"]}) == len(r["headers"]), "header names differ")
    need(len(c["fresh"]) >= 1 and all(isinstance(v, int) and v != 200 for v in c["answers"].values()), "fresh and answers")

need(AT == len(DATA), "extra lines at the end")
