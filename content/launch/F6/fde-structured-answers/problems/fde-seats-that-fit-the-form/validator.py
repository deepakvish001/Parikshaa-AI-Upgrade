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
    need(set(c) == {"request", "fields"} and isinstance(c["request"], dict) and len(c["request"]) <= 20, "request and fields")
    need(1 <= len(c["fields"]) <= 12 and len({f["name"] for f in c["fields"]}) == len(c["fields"]), "1 to 12 fields with different names")
    for f in c["fields"]:
        need(set(f) <= {"name", "type", "required", "min", "max", "allowed"} and type(f["required"]) is bool, "a field's keys")
        need(f["type"] in ("text", "whole", "yesno"), "a field's type")
        need(f["type"] == "whole" or not {"min", "max"} & set(f), "min and max are for whole")
        need(f["type"] == "text" or "allowed" not in f, "allowed is for text")
        need(-10**9 <= f.get("min", f.get("max", 0)) <= f.get("max", f.get("min", 0)) <= 10**9, "min is not above max")

need(AT == len(DATA), "extra lines at the end")
