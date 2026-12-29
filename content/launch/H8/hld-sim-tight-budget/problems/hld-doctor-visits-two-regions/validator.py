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
t = ints(1, 1, 40)[0]
names = {"calls": (1, 50), "files": (1, 50), "server_rps": (50, 5000), "work_ms": (1, 500), "file_trips": (1, 10), "call_trips": (1, 10), "home_trips": (1, 10), "between_ms": (1, 500), "server_price": (1, 10000), "region_price": (1, 10000), "cdn_price": (1, 10000), "budget": (1, 10**6)}
group = {"visits": (1, 2000), "limit_ms": (1, 5000), "north": (1, 500), "south": (1, 500), "edge": (1, 500)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"groups"}, "the names of a need")
    need(len(c["groups"]) == 3, "three groups")
    for d, limits in [(c, names)] + [(g, group) for g in c["groups"]]:
        for k, (lo, hi) in limits.items():
            need(type(d[k]) is int and lo <= d[k] <= hi, f"{k} out of range")
    need(all(set(g) == set(group) for g in c["groups"]), "the names of a group")

need(AT == len(DATA), "extra lines at the end")
