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
t = ints(1, 1, 15)[0]
names = {"grow_giant": (100, 400), "grow_small": (100, 400), "window_min": (1, 1440), "merge_min": (1, 60), "giant_by": (1, 1440), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"firms", "kinds"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(c["giant_by"] <= c["window_min"], "giant_by is within the window")
    f = c["firms"]
    need(1 <= len(f) <= 200 and all(type(x) is int for x in f) and 1 <= f[0] <= 2000 and set(f[1:]) <= {1, 2, 4, 8, 16}, "the firms")
    k = c["kinds"]
    need(1 <= len(k) <= 5 and all(len(r) == 3 and all(type(x) is int for x in r) for r in k), "1 to 5 kinds of three numbers")
    need(all(1 <= b <= 1000 and 1 <= m <= 60 and 1 <= p <= 1000 for b, m, p in k), "a kind out of range")

need(AT == len(DATA), "extra lines at the end")
