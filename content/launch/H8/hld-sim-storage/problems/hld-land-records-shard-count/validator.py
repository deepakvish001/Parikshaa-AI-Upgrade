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
names = {"gb_now": (1, 10**6), "gb_year": (0, 10**5), "years": (1, 10), "writes": (1, 10**6), "big_percent": (100, 190), "hot_percent": (100, 190), "find_ms": (1, 100), "ask_ms": (1, 20), "limit_ms": (1, 2000), "budget": (1, 10**7)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"machines"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(1 <= len(c["machines"]) <= 5, "1 to 5 machines")
    for row in c["machines"]:
        need(len(row) == 3 and all(type(x) is int for x in row), "a machine has three whole numbers")
        need(100 <= row[0] <= 20000 and 100 <= row[1] <= 20000 and 1 <= row[2] <= 10**5, "a machine out of range")

need(AT == len(DATA), "extra lines at the end")
