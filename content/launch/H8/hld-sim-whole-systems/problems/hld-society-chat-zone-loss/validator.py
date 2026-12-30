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
names = {"online": (1, 5000000), "messages": (0, 100000), "back_s": (1, 600), "history": (0, 50), "store_ops": (100, 100000), "safe": (0, 4), "zone_price": (0, 1000), "store_price": (1, 1000), "copy_price": (1, 1000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"kinds"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    b = c["kinds"]
    need(len(b) == 3 and all(len(r) == 3 and all(type(x) is int for x in r) for r in b), "kinds has 3 rows of three")
    need(all(1 <= p <= 200000 and 1 <= j <= 5000 and 1 <= m <= 1000 for p, j, m in b), "a kind out of range")

need(AT == len(DATA), "extra lines at the end")
