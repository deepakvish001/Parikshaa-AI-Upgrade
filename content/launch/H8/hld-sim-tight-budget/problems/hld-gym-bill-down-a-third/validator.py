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
names = {"busy_hours": (1, 23), "busy_rate": (1, 200000), "quiet_rate": (1, 200000), "server_rps": (100, 5000), "gb_a_day": (1, 1000), "kept_days": (1, 365), "opens": (100, 100000), "slow_percent": (0, 100), "backup_days": (1, 60), "lose_hours": (1, 24), "max_changes": (1, 4), "server_hour": (1, 1000), "cold_gb": (1, 100), "hot_gb": (1, 100), "fetch": (1, 1000), "backup_price": (1, 100000)}
sizes = {"busy_servers": (1, 500), "quiet_servers": (1, 500), "hot_days": (0, 365), "backup_every": (1, 24)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"ages", "now"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(c["opens"] % 100 == 0 and c["cold_gb"] < c["hot_gb"], "opens a multiple of 100, cold cheaper than hot")
    a, now = c["ages"], c["now"]
    need(1 <= len(a) <= 8 and a[0] == [0, 0], "ages starts with 0, 0 and has at most 8 rows")
    need(all(x[0] < y[0] and x[1] < y[1] for x, y in zip(a, a[1:])) and a[-1][0] <= c["kept_days"] and a[-1][1] <= 100, "ages rises")
    need(set(now) == set(sizes) and all(type(now[k]) is int and lo <= now[k] <= hi for k, (lo, hi) in sizes.items()), "today's design")
    room = 70 * c["server_rps"]
    need(c["busy_rate"] * 100 <= (now["busy_servers"] - 1) * room and c["quiet_rate"] * 100 <= (now["quiet_servers"] - 1) * room, "today's design keeps the door promise")
    need(100 - max(p for d, p in a if d <= now["hot_days"]) <= c["slow_percent"] and now["backup_every"] <= c["lose_hours"], "today's design keeps the other promises")

need(AT == len(DATA), "extra lines at the end")
