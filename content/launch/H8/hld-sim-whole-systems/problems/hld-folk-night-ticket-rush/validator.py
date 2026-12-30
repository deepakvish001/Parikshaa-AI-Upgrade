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
t = ints(1, 1, 3)[0]
names = {"seats": (1, 10000), "crowd": (1, 50000), "goal": (1, 10000), "late_max": (0, 10000), "by": (2, 30), "form_min": (1, 5), "quit_every": (2, 20), "per_door": (1, 50), "per_slot": (1, 10), "door_price": (1, 1000), "slot_price": (1, 1000), "budget": (1, 100000)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"down"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(c["goal"] <= c["seats"], "goal is at most seats")
    d = c["down"]
    need(len(d) == 2 and all(type(x) is int for x in d) and 0 <= d[0] < c["by"] and 0 <= d[1] <= c["by"] - d[0], "down is inside the sale")

need(AT == len(DATA), "extra lines at the end")
