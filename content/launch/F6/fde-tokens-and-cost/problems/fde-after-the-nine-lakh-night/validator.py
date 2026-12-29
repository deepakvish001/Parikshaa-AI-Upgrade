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
    need(set(c) == {"soft", "hard", "events"}, "soft, hard and events")
    need(1 <= c["soft"] <= c["hard"] <= 10 ** 9, "soft or hard out of range")
    need(len(c["events"]) <= 1000, "at most 1000 events")
    for kind, day, amount in c["events"]:
        need(kind in ("ask", "cost") and len(day) == 10, "an event is an ask or a cost of a day")
        need((1 if kind == "ask" else 0) <= amount <= 10 ** 9, "an amount is out of range")

need(AT == len(DATA), "extra lines at the end")
