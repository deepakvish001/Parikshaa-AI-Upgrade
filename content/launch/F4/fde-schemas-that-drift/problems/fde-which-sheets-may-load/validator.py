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
TYPES = ("whole", "decimal", "text", "date", "yesno")
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"contract", "sheets"}, "contract and sheets")
    k = c["contract"]
    need(set(k) == {"columns", "percent", "together"} and 0 <= k["percent"] <= 100 and 2 <= k["together"] <= 40, "limits")
    need(1 <= len(k["columns"]) <= 10 and len({x["name"] for x in k["columns"]}) == len(k["columns"]), "contract columns")
    need(all(x["type"] in TYPES and isinstance(x["must"], bool) for x in k["columns"]), "a contract column")
    need(len(c["sheets"]) <= 40 and len({s["workshop"] for s in c["sheets"]}) == len(c["sheets"]), "sheets")
    for s in c["sheets"]:
        need(set(s) == {"workshop", "columns", "rows", "usual", "odd"}, "a sheet")
        names = [x["name"] for x in s["columns"]]
        need(len(names) == len(set(names)) and all(x["type"] in TYPES for x in s["columns"]), "a sheet's columns")
        need(0 <= s["rows"] <= 100000 and 0 <= s["usual"] <= 100000, "rows or usual")
        need(all(x in names and 1 <= v <= s["rows"] for x, v in s["odd"].items()), "odd")

need(AT == len(DATA), "extra lines at the end")
