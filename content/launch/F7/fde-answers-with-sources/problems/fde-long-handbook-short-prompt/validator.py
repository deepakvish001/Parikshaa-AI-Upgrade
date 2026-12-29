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
    need(set(c) == {"budget", "fixed", "parts"} and 0 <= c["budget"] <= 100000 and 0 <= c["fixed"] <= 100000, "budget or fixed")
    need(1 <= len(c["parts"]) <= 6 and len({p["name"] for p in c["parts"]}) == len(c["parts"]), "1 to 6 parts with different names")
    need(all(p["percent"] >= 0 for p in c["parts"]) and sum(p["percent"] for p in c["parts"]) <= 100, "percents")
    for part in c["parts"]:
        need(len(part["passages"]) <= 60 and all(1 <= p["words"] <= 5000 for p in part["passages"]), "passages")
        need(len({p["rule"] for p in part["passages"]}) == len(part["passages"]), "the rules of a part differ")

need(AT == len(DATA), "extra lines at the end")
