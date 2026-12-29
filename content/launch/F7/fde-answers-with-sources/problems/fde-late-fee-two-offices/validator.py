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
FACTS = {"campus", "course", "level"}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"claims", "student"} and set(c["student"]) == FACTS, "claims and student")
    need(len(c["claims"]) <= 12 and len({x["source"] for x in c["claims"]}) == len(c["claims"]), "up to 12 claims with different sources")
    for x in c["claims"]:
        need(set(x) == {"source", "office", "only", "fee"} and x["office"] in ("senate", "exam office", "college") and 0 <= x["fee"] <= 100000, "a claim's fields")
        need(set(x["only"]) <= FACTS and all(isinstance(v, str) and v for v in x["only"].values()), "only names the three facts")
    need(all(len({x["only"][f] for x in c["claims"] if f in x["only"]}) <= 4 for f in FACTS), "at most 4 values for a fact")

need(AT == len(DATA), "extra lines at the end")
