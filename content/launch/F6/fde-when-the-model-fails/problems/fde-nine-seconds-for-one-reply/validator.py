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
    need(set(c) == {"deadline", "waited", "steps"} and 1 <= c["deadline"] <= 20000 and 0 <= c["waited"] <= 20000, "deadline or waited")
    need(1 <= len(c["steps"]) <= 12 and len({s["name"] for s in c["steps"]}) == len(c["steps"]), "the steps")
    for s in c["steps"]:
        need(set(s) == {"name", "limit", "least", "must", "takes", "ok"}, "a step")
        need(1 <= s["least"] <= s["limit"] <= 20000 and 0 <= s["takes"] <= 30000, "a step's times")

need(AT == len(DATA), "extra lines at the end")
