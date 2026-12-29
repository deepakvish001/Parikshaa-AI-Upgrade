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
    need(set(c) == {"hall_id", "halls", "usual", "order"}, "hall_id, halls, usual and order")
    need(len(c["halls"]) <= 50 and len(c["order"]) <= 15 and len(set(c["order"])) == len(c["order"]), "too many halls, or a fact twice")
    for r in list(c["halls"].values()) + [dict(c["usual"], name="x")]:
        need(isinstance(r.get("name"), str), "every hall has a name")
        for v in r.values():
            need(v is None or isinstance(v, (bool, int)) or (isinstance(v, str) and 1 <= len(v) <= 100 and "\n" not in v), "a bad value")

need(AT == len(DATA), "extra lines at the end")
