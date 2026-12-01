# Args: seed n m k vmode. Prints one test: "n m k", then n lines of m card codes.
# k is a number, or "R" for a random k in 0..10^9, or "L<d>" for (length of the outer ring) * 7 + d.
# Size note: 500 x 500 cards with codes up to 99 is about 730 KB of input and the same of output,
# under the 900 KB cap, so every stated limit is reached as written.
# vmode (the card codes):
#   rand  - random in 0..99
#   digit - random in 0..9
#   index - (row * m + col) % 100: neighbours differ, so any wrong move shows
#   max   - every code 99 except a few 0s (the longest output lines with a visible move)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
kspec = args[3] if len(args) > 3 else "R"
vmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)

if kspec == "R":
    k = rng.randint(0, 10**9)
elif kspec.startswith("L"):
    outer = m if n == 1 else (n if m == 1 else 2 * (n + m) - 4)
    k = outer * 7 + int(kspec[1:])
else:
    k = int(kspec)

if vmode == "rand":
    g = [[rng.randint(0, 99) for _ in range(m)] for _ in range(n)]
elif vmode == "digit":
    g = [[rng.randint(0, 9) for _ in range(m)] for _ in range(n)]
elif vmode == "index":
    g = [[(i * m + j) % 100 for j in range(m)] for i in range(n)]
elif vmode == "max":
    g = [[99] * m for _ in range(n)]
    for _ in range(max(1, n * m // 50)):
        g[rng.randrange(n)][rng.randrange(m)] = 0
else:
    raise SystemExit("unknown vmode " + vmode)

lines = [f"{n} {m} {k}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(lines) + "\n")
