import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, q, kind = A[0], A[1], A[2]
styles = ["serif 12", "bold 12", "serif 20"] if kind != "large" else [f"{f} {s}" for f in ("serif", "bold", "mono") for s in (9, 12, 20, 40)]
rows = []
size = {"main": 0, "note": 0}
at = "main"
last_range = None
def span(n):
    a = rng.randint(1, max(1, n))
    if kind == "large":
        return a, min(max(1, n), a + rng.randint(0, 40))
    return a, rng.randint(a, max(a, n))
while len(rows) < q - 2:
    x = rng.random()
    n = size[at]
    if x < 0.2 or (n < 6 and x < 0.4):
        k = rng.randint(1, 20 if kind == "large" else 4)
        rows.append(f"append {''.join(rng.choice('abcdefgh') for _ in range(k))} {rng.choice(styles)}")
        size[at] += k
    elif x < 0.55:
        a, b = span(n)
        if rng.random() < 0.12:
            a, b = rng.choice([(0, 1), (b + 1, a), (1, n + 1), (n + 1, n + 1)])
        rows.append(f"format {a} {b} {rng.choice(styles)}")
    elif x < 0.68:
        a, b = span(n)
        if rng.random() < 0.1:
            a, b = rng.choice([(0, 1), (1, n + 1)])
        rows.append(f"erase {a} {b}")
        if 1 <= a <= b <= n:
            size[at] -= b - a + 1
    elif x < 0.82 and not (kind == "large" and rng.random() < 0.7):
        rows.append("runs")
    elif x < 0.92:
        rows.append("pool")
    elif kind != "one":
        at = rng.choice(["main", "note"])
        rows.append(f"text {at}")
rows += ["runs", "pool"]
print(q)
print("\n".join(rows))
