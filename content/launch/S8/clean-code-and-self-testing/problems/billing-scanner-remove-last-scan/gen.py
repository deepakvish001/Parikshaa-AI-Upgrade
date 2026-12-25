import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n mode [top]
# mix (top = largest code) | rich (only dear scans, int overflow) | far (wrong removals after many scans)
# deep (remove the oldest codes first, a search from the end is n^2) | onecode (one code, many prices:
# newest against oldest) | emptied (codes emptied, removed again, then scanned again)
n, mode = A[1], A[2]
print(n)
if mode == "rich":
    for _ in range(n):
        print("+", rng.randint(1, 50), 1000000)
elif mode == "far":
    h = n // 2
    for i in range(h):
        print("+", i + 1, rng.randint(1, 100))
    for i in range(n - h):
        print("-", 10**9)
elif mode == "deep":
    h = n // 2
    for i in range(h):
        print("+", i + 1, rng.randint(1, 100))
    for i in range(n - h):
        print("-", i + 1)
elif mode == "onecode":
    c = rng.randint(1, 10**9)
    h = 3 * n // 5
    for _ in range(h):
        print("+", c, rng.randint(1, 10**6))
    for _ in range(n - h):
        print("-", c)
elif mode == "emptied":
    out, c = [], 0
    while len(out) < n:
        c += 1
        out += [f"+ {c} {rng.randint(1, 100)}", f"- {c}", f"- {c}", f"+ {c} {rng.randint(1, 100)}", f"- {c}", f"- {c}", f"+ {c} {rng.randint(1, 100)}"]
    print(*out[:n], sep="\n")
else:
    top = A[3]
    for _ in range(n):
        if rng.random() < 0.6:
            print("+", rng.randint(1, top), rng.randint(1, 100))
        else:
            print("-", rng.randint(1, top))
