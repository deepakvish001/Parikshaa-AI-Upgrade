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
TESTS = {"is", "is not", "below", "at most", "above", "at least", "in", "missing"}
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"rules", "claims"} and len(c["rules"]) <= 30 and len(c["claims"]) <= 60, "rules and claims")
    need(len({r["name"] for r in c["rules"]}) == len(c["rules"]), "a name twice")
    for r in c["rules"]:
        need(r["then"] in ("refuse", "director", "manager", "pass"), "then")
        for x in r["all"] + r.get("unless", []):
            need(x[1] in TESTS and len(x) == (2 if x[1] == "missing" else 3), "a condition")
            need(x[1] != "in" or type(x[2]) is list, "in needs a list")
            if x[1] in ("below", "at most", "above", "at least"):
                need(type(x[2]) is int and all(y.get(x[0]) is None or type(y[x[0]]) is int for y in c["claims"]), "whole numbers")
        need(len(r["all"]) <= 6 and len(r.get("unless", [])) <= 6, "too many conditions")

need(AT == len(DATA), "extra lines at the end")
