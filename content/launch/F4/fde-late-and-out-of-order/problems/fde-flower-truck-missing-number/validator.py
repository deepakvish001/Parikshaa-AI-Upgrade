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
    need(set(c) == {"wait", "give_up", "events"}, "wait, give_up, events")
    need(1 <= c["wait"] <= 3600 and 1 <= c["give_up"] <= 3600 and len(c["events"]) <= 2000, "wait, give_up or too many events")
    last = 0
    for e in c["events"]:
        need(len(e) in (1, 2) and last <= e[0] <= 10**6 and 1 <= e[-1 if len(e) == 2 else 0] + (len(e) == 1) and (len(e) == 1 or e[1] <= 5000), "an event out of order or range")
        last = e[0]

need(AT == len(DATA), "extra lines at the end")
