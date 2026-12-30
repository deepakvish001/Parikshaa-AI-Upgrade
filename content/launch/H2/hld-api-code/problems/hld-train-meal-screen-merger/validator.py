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

q = ints(1, 1, 200)[0]
for _ in range(q):
    try:
        x = json.loads(line())
    except ValueError:
        need(False, "a line is not JSON")
    need(isinstance(x, dict) and set(x) == {"fields", "needs", "deadline", "services"}, "the four parts of a screen")
    s, fields, needs = x["services"], x["fields"], x["needs"]
    need(type(x["deadline"]) is int and 1 <= x["deadline"] <= 5000, "deadline out of range")
    need(isinstance(s, dict) and 1 <= len(s) <= 3, "1 to 3 services")
    for v in s.values():
        need(set(v) == {"ms", "data"} and type(v["ms"]) is int and 1 <= v["ms"] <= 5000, "ms out of range")
        need(v["data"] is None or all(type(y) in (int, str) for y in v["data"].values()), "a value is a number or a word")
    need(1 <= len(fields) <= 9 and len(set(fields)) == len(fields), "1 to 9 fields, none twice")
    for f in list(fields) + list(needs.values()):
        service, name = f.split(".")
        need(service in s and (s[service]["data"] is None or name in s[service]["data"]), "a field nobody has")
    for a in needs:
        need(a in s, "a need of an unknown service")
        b, steps = a, 0
        while b in needs:
            b, steps = needs[b].split(".")[0], steps + 1
            need(steps <= 3, "needs in a circle")

need(AT == len(DATA), "extra lines at the end")
