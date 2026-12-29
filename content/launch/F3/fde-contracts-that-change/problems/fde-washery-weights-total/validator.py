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
    need(set(c) == {"limit", "wagons"}, "limit and wagons")
    need(type(c["limit"]) is int and 0 <= c["limit"] <= 200000, "limit out of range")
    need(len(c["wagons"]) <= 60, "too many wagons")
    need(len({w["no"] for w in c["wagons"]}) == len(c["wagons"]), "a wagon twice in one night")
    for w in c["wagons"]:
        need(set(w) <= {"no", "kg"}, "no and kg")
        kg = w.get("kg")
        need(kg is None or type(kg) in (int, str, bool), "a number, a text, true, false or null")
        need(type(kg) is not int or 0 <= kg <= 200000, "kg out of range")
        need(type(kg) is not str or len(kg) <= 20, "a long text")

need(AT == len(DATA), "extra lines at the end")
