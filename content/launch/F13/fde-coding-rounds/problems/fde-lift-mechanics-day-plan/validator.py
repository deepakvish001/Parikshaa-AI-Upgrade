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
import re


def fine(a, b):
    return all(re.fullmatch("[01][0-9]:[0-5][0-9]|2[0-3]:[0-5][0-9]", x) for x in (a, b)) and a <= b


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"calls", "mechanics", "travel"} and len(c["calls"]) <= 60 and len(c["mechanics"]) <= 12, "the case")
    areas = set(c["travel"])
    for a in areas:
        need(set(c["travel"][a]) == areas and all(0 <= v <= 120 and c["travel"][b][a] == v for b, v in c["travel"][a].items()), "travel")
    need(len({x["id"] for x in c["calls"]}) == len(c["calls"]) and len({x["name"] for x in c["mechanics"]}) == len(c["mechanics"]), "an id or a name twice")
    for x in c["calls"]:
        need(5 <= x["minutes"] <= 240 and x["area"] in areas and fine(x["from"], x["to"]) and type(x["stuck"]) is bool, "a call")
    for x in c["mechanics"]:
        need(x["base"] in areas and fine(x["from"], x["to"]) and x["from"] < x["to"], "a mechanic")

need(AT == len(DATA), "extra lines at the end")
