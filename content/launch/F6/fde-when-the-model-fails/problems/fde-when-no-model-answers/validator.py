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
    need(set(c) == {"rules", "bags"} and 1 <= len(c["rules"]) <= 15 and 1 <= len(c["bags"]) <= 30, "rules and bags")
    for r in c["rules"]:
        need(set(r) == {"name", "when", "say"}, "a rule")
        need(not re.search(r"[{}]", re.sub(r"\{[a-z_]+\}", "", r["say"])), "a brace that is no place")
        for w in r["when"].values():
            need(w is None or type(w) in (str, int) or type(w) is list and w and all(type(x) in (str, int) for x in w), "a condition")
    need(c["rules"][-1]["when"] == {} and "{" not in c["rules"][-1]["say"], "the last rule always fits")
    for b in c["bags"]:
        need(all(v is None or type(v) in (str, int) for v in b.values()), "a value")

need(AT == len(DATA), "extra lines at the end")
