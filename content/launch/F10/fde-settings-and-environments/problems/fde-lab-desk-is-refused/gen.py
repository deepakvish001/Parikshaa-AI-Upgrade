import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
seed, t, n, kind = A[0], A[1], A[2], A[3]
PROXY = ["10.9.0.1", "10.9.0.2", "10.4.0.1", "192.168.1.1"]
OUT = ["203.0.113.50", "198.51.100.7", "8.8.4.4"]
JUNK = ["unknown", "", " ", "10.4.2", "10.4.2.256", "10.04.2.7", "10.4.2.7:5123", "10.4.2.٧", "10.4.2.7.1", "::1", "-", "10.4..7", "+10.4.2.7", "::ffff:", "::FFFF:10.4.2.7", "10.4.2.0/24", "1e1.4.2.7", "00.4.2.7"]
def inside():
    return "10.4.%d.%d" % (rng.choice([0, 2, 15, 16, 31, 32]), rng.choice([0, 1, 7, 127, 128, 255]))
def dress(a):
    a = "::ffff:" + a if rng.random() < 0.2 else a
    return " " * rng.choice([0, 1, 1, 2]) + a + " " * rng.choice([0, 0, 1])
print(t)
for _ in range(t):
    proxies = rng.sample(PROXY, rng.randint(1, 4)) if rng.random() < 0.93 else []
    peer = rng.choice(proxies) if proxies and rng.random() < (0.6 if kind == "direct" else 0.9) else rng.choice([inside(), rng.choice(OUT)])
    parts = []
    for _ in range(rng.randint(0, n)):
        r = rng.random()
        parts.append(inside() if r < 0.5 else rng.choice(OUT) if r < 0.7 else rng.choice(PROXY) if r < 0.85 else rng.choice(JUNK))
    if kind != "bare" or rng.random() < 0.5:
        parts.append(rng.choice(JUNK) if rng.random() < (0.5 if kind == "junk" else 0.1) else rng.choice([inside(), inside(), rng.choice(OUT)]))
    for _ in range(rng.choice([0, 0, 1, 1, 2])):
        if proxies:
            parts.append(rng.choice(proxies))
    header = ",".join(p if p in JUNK else dress(p) for p in parts)[:300] if parts and rng.random() < 0.95 else rng.choice([None, "", " "])
    allow = []
    for _ in range(rng.randint(0 if kind != "bits" else 1, 3)):
        a = rng.choice([inside(), inside(), inside(), rng.choice(OUT)])
        k = rng.choice([19, 20, 21, 25, 31, 32, 17]) if kind == "bits" else rng.choice([8, 16, 20, 24, 25, 30, 32, None, None, 0 if rng.random() < 0.2 else 24])
        allow.append(a if k is None else "%s/%d" % (a, k))
    if rng.random() < 0.15:
        peer = "::ffff:" + peer
    print(json.dumps({"peer": peer, "header": header, "proxies": proxies, "allow": allow}, ensure_ascii=False))
