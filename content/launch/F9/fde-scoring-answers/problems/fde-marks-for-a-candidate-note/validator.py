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
    need(set(c) == {"rubric", "notes"} and 1 <= len(c["notes"]) <= 40, "a rubric and 1 to 40 notes")
    r = c["rubric"]
    need(set(r) == {"lines", "faults", "cap"} and 1 <= len(r["lines"]) <= 10 and 0 <= r["cap"] <= 100, "1 to 10 lines, cap 0 to 100")
    top = {}
    for x in r["lines"]:
        need(set(x) == {"id", "weight", "out_of", "must"} and 1 <= x["weight"] <= 20 and 1 <= x["out_of"] <= 10 and isinstance(x["must"], bool), "a line out of range")
        top[x["id"]] = x["out_of"]
    need(len(top) == len(r["lines"]), "ids are different")
    need(len(r["faults"]) <= 6 and all(1 <= p <= 100 for p in r["faults"].values()), "at most 6 faults of 1 to 100 points")
    for n in c["notes"]:
        need(set(n) == {"marks", "faults"} and all(f in r["faults"] for f in n["faults"]), "faults of the rubric")
        for k, m in n["marks"].items():
            need(k in top and (m is None or m == "na" or type(m) is int and 0 <= m <= top[k]), "a mark out of range")

need(AT == len(DATA), "extra lines at the end")
