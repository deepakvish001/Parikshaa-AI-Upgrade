import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, t, n = A[1], A[2], A[3]
k = n
if kind in ("late", "allflaky"):
    k = rng.randint(0, n)
if kind == "none":
    k = 0
weights = {"calm": ["ok"], "allflaky": ["flaky"], "broken": ["broken", "flaky", "ok"], "chain": ["chain", "ok", "flaky"]}.get(kind, ["ok", "ok", "flaky", "broken", "chain"])
print(t, n, k)
for i in range(n):
    what = rng.choice(weights)
    if kind == "tail" and i == n - 1:
        what = "flaky"
    print(what, rng.randint(0, 1000))
