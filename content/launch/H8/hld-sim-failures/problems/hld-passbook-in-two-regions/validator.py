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
names = {"servers": (1, 12), "start_min": (1, 60), "load_min": (1, 600), "replay": (1, 100), "send_min": (0, 30), "own_ms": (1, 100), "trip_ms": (1, 300), "limit_ms": (1, 500), "server_price": (1, 1000), "ship_price": (1, 100), "snap_price": (1, 1000), "sync_price": (1, 10000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"disasters"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(1 <= len(c["disasters"]) <= 6, "one to six disasters")
    for d in c["disasters"]:
        need(set(d) == {"kind", "minutes", "loss_min", "back_min"} and d["kind"] in ("region", "garbled", "link"), "a disaster's names")
        need(all(type(d[k]) is int and lo <= d[k] <= 10000 for k, lo in (("minutes", 1), ("loss_min", 0), ("back_min", 0))), "a disaster's numbers")

need(AT == len(DATA), "extra lines at the end")
