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
names = {"bulk_work": (1, 12), "open_time": (1, 5), "urgent_limit": (1, 10), "bulk_limit": (1, 60), "urgent_price": (1, 100), "shared_price": (1, 100), "budget": (1, 2000)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"arrivals"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    a = c["arrivals"]
    need(1 <= len(a) <= 40 and all(len(r) == 2 and all(type(x) is int for x in r) for r in a), "rows of arrivals")
    need(all(0 <= r[0] <= 20 and 0 <= r[1] <= 5 for r in a), "arrivals out of range")

need(AT == len(DATA), "extra lines at the end")
