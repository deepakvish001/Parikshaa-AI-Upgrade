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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"today", "quiet", "nights", "keys", "programs", "others"}, "the six parts of a case")
    need(1 <= c["today"] <= 10000 and 1 <= c["quiet"] <= 40 and 0 <= c["nights"] <= 60, "today, quiet or nights")
    ids = [k["id"] for k in c["keys"]]
    need(1 <= len(ids) <= 2 and len(set(ids)) == len(ids) and all(re.fullmatch(r"K[1-9]\d{0,5}", i) for i in ids), "1 or 2 keys")
    need(len({k["made"] for k in c["keys"]}) == len(ids), "two keys made on one day")
    for k in c["keys"]:
        need(0 <= k["made"] < c["today"] and (k["last_used"] is None or k["made"] <= k["last_used"] <= c["today"]), "made or last_used")
    need(1 <= len(c["programs"]) <= 30 and len(c["others"]) <= 10, "1 to 30 programs, 0 to 10 others")
    need(len({p["name"] for p in c["programs"]}) == len(c["programs"]), "a name twice")
    for p in c["programs"] + c["others"]:
        need(p["key"] in ids and 1 <= p["every"] <= 40 and 1 <= p["next"] <= p["every"], "key, every or next")
    need(all(isinstance(p["with_new"], int) and re.fullmatch(r"[a-z0-9]+", p["name"]) for p in c["programs"]), "name or with_new")

need(AT == len(DATA), "extra lines at the end")
