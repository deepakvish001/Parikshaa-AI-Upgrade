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
    need(set(c) == {"budget", "deadline", "closing", "start", "steps"}, "budget, deadline, closing, start and steps")
    need(0 <= c["budget"] <= 100000 and 0 <= c["deadline"] <= 1000 and 0 <= c["start"] <= 1000 and len(c["steps"]) <= 60, "a number out of range")
    need(0 <= c["closing"]["most_paise"] <= 20000 and 0 <= c["closing"]["most_seconds"] <= 300, "closing")
    need(len({s["name"] for s in c["steps"]}) == len(c["steps"]), "different names")
    for s in c["steps"]:
        need(0 <= s["most_paise"] <= 20000 and 0 <= s["seconds"] <= s["most_seconds"] <= 300, "a step")
        need(s["paise"] is None or 0 <= s["paise"] <= s["most_paise"], "a charge")

need(AT == len(DATA), "extra lines at the end")
