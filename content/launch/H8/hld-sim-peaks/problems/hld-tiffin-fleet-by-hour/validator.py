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
t = ints(1, 1, 50)[0]
names = {"server_rps": (100, 5000), "delay": (1, 3), "most_new": (1, 500), "most": (1, 500), "price": (1, 1000), "budget": (1, 10**7)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"orders"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(len(c["orders"]) == 24 and all(type(o) is int and 0 <= o <= 200000 for o in c["orders"]), "orders has 24 numbers from 0 to 200000")

need(AT == len(DATA), "extra lines at the end")
