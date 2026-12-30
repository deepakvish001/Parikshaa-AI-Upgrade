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
t = ints(1, 1, 6)[0]
names = {"server_rps": (100, 5000), "start": (1, 200), "least": (1, 200), "most": (1, 200), "max_turns": (0, 20), "price": (1, 1000), "budget": (1, 10**7)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"load"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(c["least"] <= c["start"] <= c["most"], "least, start, most in this order")
    need(1 <= len(c["load"]) <= 48 and all(type(x) is int and 0 <= x <= 200000 for x in c["load"]), "load has 1 to 48 numbers from 0 to 200000")

need(AT == len(DATA), "extra lines at the end")
