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
    need(set(c) == {"bills", "changes", "stops", "busy"}, "bills, changes, stops and busy")
    need(all(0 <= b <= 100000 for b in c["bills"].values()), "a bill is out of range")
    need(len(c["changes"]) <= 30 and len({x["id"] for x in c["changes"]}) == len(c["changes"]), "at most 30 changes with different ids")
    for x in c["changes"]:
        need(set(x) == {"id", "order", "add", "what", "phone"} and x["order"] in c["bills"] and -5000 <= x["add"] <= 5000, "a change is wrong")
    need(len(c["stops"]) <= 20 and len(set(c["stops"])) == len(c["stops"]) and all(1 <= s <= 200 for s in c["stops"]), "stops out of range")
    need(len(c["busy"]) <= 5 and all(1 <= k <= 9 for b in c["busy"] for k in b.values()), "busy out of range")

need(AT == len(DATA), "extra lines at the end")
