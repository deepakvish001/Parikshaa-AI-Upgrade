# Args: seed n mode [p]. Prints one test: n, then a line s of n letters B and G.
# Modes:
#   random - B or G with chance 1/2 each
#   biased - B with chance p percent (default 70): long even groups get rare
#   alt    - B, G, B, G, ...: the whole line (n even) or all but 1 student is the answer
#   boys   - only B: no even group, the answer is 0 0
#   blocks - blocks of random length, all B or all G
#   walk   - a balance pulled back towards 0, so the same balance comes back very often
#   plant  - a long even group in the middle, with only B before it and after it
#   wave   - runs of B and of G in turn, lengths 1..3000: the balance goes far above and below 0
#            (catches a key of |balance| and a too small array offset)
#   tie    - 2 equally long even groups separated by B's, plus noise: tests the earliest start
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
p = int(args[3]) if len(args) > 3 else 70
rng = random.Random(seed)


def even_group(m):
    half = m // 2
    g = ["B"] * half + ["G"] * half
    rng.shuffle(g)
    return g


if mode == "biased":
    s = ["B" if rng.randrange(100) < p else "G" for _ in range(n)]
elif mode == "alt":
    s = ["B" if i % 2 == 0 else "G" for i in range(n)]
elif mode == "boys":
    s = ["B"] * n
elif mode == "blocks":
    s = []
    while len(s) < n:
        s += [rng.choice("BG")] * rng.randint(1, 6)
    s = s[:n]
elif mode == "walk":
    s = []
    b = 0
    for _ in range(n):
        q = 0.5 - 0.1 * max(-4, min(4, b))
        if rng.random() < q:
            s.append("B")
            b += 1
        else:
            s.append("G")
            b -= 1
elif mode == "wave":
    s = []
    c = "G"
    while len(s) < n:
        s += [c] * rng.randint(1, 3000)
        c = "B" if c == "G" else "G"
    s = s[:n]
elif mode == "plant":
    m = (n * 2 // 3) // 2 * 2
    left = (n - m) // 2
    s = ["B"] * left + even_group(m) + ["B"] * (n - m - left)
elif mode == "tie":
    # B-block, even group of length m, B-block, even group of length m, B-block
    m = max(2, (n // 3) // 2 * 2)
    gap = max(1, (n - 2 * m) // 3)
    s = ["B"] * gap + even_group(m) + ["B"] * gap + even_group(m)
    s += ["B"] * (n - len(s))
    s = s[:n]
else:
    s = [rng.choice("BG") for _ in range(n)]
print(n)
print("".join(s))
