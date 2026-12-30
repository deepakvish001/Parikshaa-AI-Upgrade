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
t = ints(1, 1, 30)[0]
names = {"worker_eps": (100, 10000), "batch_price": (1, 100000), "live_price": (1, 100000), "stream_price": (1, 100000), "budget": (1, 10**7)}
feature = {"events": (1, 100000), "scan_s": (1, 100000), "run_price": (1, 1000), "stale_min": (1, 5000), "exact": (0, 1)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"features"}, "the names of a need")
    need(len(c["features"]) == 5 and all(set(f) == set(feature) for f in c["features"]), "five features")
    for d, limits in [(c, names)] + [(f, feature) for f in c["features"]]:
        for k, (lo, hi) in limits.items():
            need(type(d[k]) is int and lo <= d[k] <= hi, f"{k} out of range")

need(AT == len(DATA), "extra lines at the end")
