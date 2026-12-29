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
    need(set(c) == {"notice", "limit", "sales"}, "notice, limit and sales")
    need(0 <= c["notice"] <= c["limit"] <= 300, "notice or limit out of range")
    need(len(c["sales"]) <= 40 and len({s["id"] for s in c["sales"]}) == len(c["sales"]), "sales")
    last = -300
    for s in c["sales"]:
        need(set(s) == {"id", "at", "takes", "pays"}, "the fields of a sale")
        need(last <= s["at"] <= 400 and 1 <= s["takes"] <= 400 and 0 <= s["pays"] <= s["takes"] and s["at"] + s["takes"] > 0, "a sale out of range or out of order")
        last = s["at"]

need(AT == len(DATA), "extra lines at the end")
