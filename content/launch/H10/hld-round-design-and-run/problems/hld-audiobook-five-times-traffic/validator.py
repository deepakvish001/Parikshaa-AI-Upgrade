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
names = {"listeners": (1, 50000), "kbps": (16, 320), "sitting_s": (60, 7200), "server_rps": (50, 5000), "save_rps": (50, 5000), "file_mbps": (20, 10000), "line_kbps": (200, 100000), "near_ms": (1, 3000), "far_ms": (1, 3000), "start_ms": (100, 20000), "server_price": (1, 1000), "shard_price": (1, 1000), "file_price": (1, 1000), "gb_price": (1, 1000), "fixed": (0, 10**6), "bill": (1, 10**6)}
limits = {"chunk_s": (2, 30), "edge_gb": (0, 1000), "servers": (1, 500), "shards": (1, 200), "file_servers": (1, 500)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"hits", "today"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(c["near_ms"] <= c["far_ms"], "the edge is farther than the file servers")
    h, d = c["hits"], c["today"]
    need(1 <= len(h) <= 8 and h[0] == [0, 0], "hits starts with 0, 0 and has at most 8 rows")
    need(all(a[0] < b[0] and a[1] < b[1] for a, b in zip(h, h[1:])) and h[-1][0] <= 1000 and h[-1][1] <= 99, "hits rises, to at most 1000 GB and 99 percent")
    need(set(d) == set(limits) and all(type(d[k]) is int and lo <= d[k] <= hi for k, (lo, hi) in limits.items()), "today is no design")
    need(c["bill"] == c["fixed"] + d["edge_gb"] * c["gb_price"] + d["servers"] * c["server_price"] + d["shards"] * c["shard_price"] + d["file_servers"] * c["file_price"], "the bill is not the cost of today's design")
    n, p = c["listeners"], max(b for a, b in h if a <= d["edge_gb"])
    need(100 * n <= 70 * d["chunk_s"] * min(d["servers"] * c["server_rps"], d["shards"] * c["save_rps"]), "today's design is too small")
    need(n * c["kbps"] * (2 * c["sitting_s"] + d["chunk_s"]) * (100 - p) <= 2 * c["sitting_s"] * 1000 * 80 * d["file_servers"] * c["file_mbps"], "today's file servers are too few")

need(AT == len(DATA), "extra lines at the end")
