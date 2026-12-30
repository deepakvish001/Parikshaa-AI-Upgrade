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
t = ints(1, 1, 4)[0]
names = {"per_server": (1, 5000), "zones": (2, 4), "cut_at": (0, 35), "quota": (1, 300), "price": (1, 1000), "budget": (1, 10**7)}
kinds = {"normal", "festival", "outage"}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"days", "lost_limit"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(set(c["days"]) == kinds and set(c["lost_limit"]) == kinds, "the three days")
    need(all(type(x) is int and 0 <= x <= 10**6 for x in c["lost_limit"].values()), "lost_limit out of range")
    n = len(c["days"]["normal"])
    need(1 <= n <= 36 and c["cut_at"] < n, "1 to 36 slots, and the cut in one of them")
    for calls in c["days"].values():
        need(len(calls) == n and all(type(x) is int and 0 <= x <= 100000 for x in calls), "calls out of range")

need(AT == len(DATA), "extra lines at the end")
