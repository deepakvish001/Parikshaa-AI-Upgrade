import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

m, total, kind = A[1], A[2], A[3]
if kind == "one":
    m = 1
m = max(1, min(m, total))
sizes = [1] * m
for _ in range(total - m):
    sizes[rng.randrange(m)] += 1
abc = "ab" if kind in ("two", "gap", "twice") else "abcde"


def word(k, letters=abc):
    return "".join(rng.choice(letters) for _ in range(k))


logs = [word(s) for s in sizes]
if kind == "same":
    base = word(max(1, total // m))
    logs = [base] * m
if kind == "all_a":
    logs = ["a" * s for s in sizes]
if kind in ("block", "gap", "twice"):
    motif = word(max(1, min(sizes) // 2), "xyz")
    logs = [word(s, "abcdefgh") for s in sizes]
    a = rng.randrange(m)
    b = rng.randrange(a, m)
    chosen = list(range(a, b + 1))
    if kind != "block" and len(chosen) > 2:
        chosen.remove(rng.choice(chosen[1:-1]))
    for i in chosen:
        keep = max(0, len(logs[i]) - len(motif))
        logs[i] = logs[i][:keep] + motif
        if kind == "twice":
            logs[i] = (motif + logs[i])[: max(1, sizes[i])]
if kind == "ends":
    tail = word(max(1, min(sizes) - 1), "pq")
    logs = [(word(s, "abcdefgh") + tail)[-s:] for s in sizes]
if kind == "long":
    logs = ["".join(rng.choice("ab") for _ in range(s)) for s in sizes]
print(len(logs))
print(*logs, sep="\n")
