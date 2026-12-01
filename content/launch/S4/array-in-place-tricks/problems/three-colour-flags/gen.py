# Args: seed n mode. Prints one test: "n", then the n flag colours (0 saffron, 1 white, 2 green).
# Size: n up to 2 * 10^5 gives at most 4 * 10^5 bytes of input and of output, under the 900 KB cap.
# Modes:
#   random   - every colour uniform in 0..2
#   sorted   - already arranged: 0s, then 1s, then 2s (only useless swaps happen)
#   reverse  - 2s, then 1s, then 0s
#   nowhite  - only 0 and 2 (every examined flag is swapped or swapped-with-itself)
#   white    - mostly 1s with a few 0s and 2s
#   same     - every flag has 1 colour, chosen at random
#   alt      - 2 0 2 0 ... (every green swap pulls a saffron flag to mid)
#   greens   - mostly 2s: many swaps of green with green, which are not counted
#   tail     - random, but the last flag is the one only a correct last iteration (mid == high) places
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "sorted":
    c = sorted(rng.randint(0, 2) for _ in range(n))
elif mode == "reverse":
    c = sorted((rng.randint(0, 2) for _ in range(n)), reverse=True)
elif mode == "nowhite":
    c = [rng.choice((0, 2)) for _ in range(n)]
elif mode == "white":
    c = [1 if rng.random() < 0.8 else rng.choice((0, 2)) for _ in range(n)]
elif mode == "same":
    x = rng.randint(0, 2)
    c = [x] * n
elif mode == "alt":
    c = [2 if i % 2 == 0 else 0 for i in range(n)]
elif mode == "greens":
    c = [2 if rng.random() < 0.8 else rng.randint(0, 1) for _ in range(n)]
elif mode == "tail":
    c = [rng.randint(0, 2) for _ in range(n - 1)] + [0]
else:
    c = [rng.randint(0, 2) for _ in range(n)]
print(n)
print(" ".join(map(str, c)))
