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
    need(set(c) == {"records"} and 1 <= len(c["records"]) <= 60, "1 to 60 records")
    need(len({r["id"] for r in c["records"]}) == len(c["records"]), "the ids are different")
    for r in c["records"]:
        need(set(r) == {"id", "name", "born"}, "id, name and born")
        need(type(r["id"]) is int and 1 <= r["id"] <= 99999, "id out of range")
        need(isinstance(r["name"], str) and r["name"].strip() != "" and len(r["name"]) <= 60, "a name")
        need(r["born"] is None or type(r["born"]) is int and 1900 <= r["born"] <= 2026, "born out of range")

need(AT == len(DATA), "extra lines at the end")
