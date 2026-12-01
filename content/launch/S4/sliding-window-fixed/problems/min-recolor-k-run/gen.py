# Args: seed n k pw mode. Prints one test: "n k", then the fence as a string of n letters B / W.
# pw is the chance (in percent) that a plank is white in the random parts.
# Modes:
#   random    - every plank is W with chance pw percent
#   allw      - every plank is W (the answer is k)
#   allb      - every plank is B (the answer is 0)
#   lastbest  - the last k planks are all B except 1 W, every other window has >= 2 W: the last wins alone
#   firstbest - the mirror: the first window alone has the fewest W
#   alt       - W and B alternate (every window of even length has k / 2 white)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, pw = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def rand(m):
    return ["W" if rng.randrange(100) < pw else "B" for _ in range(m)]


if mode == "allw":
    s = ["W"] * n
elif mode == "allb":
    s = ["B"] * n
elif mode == "lastbest":
    # needs k >= 4 and n > k: the rest has W on every even index, so a window inside it has >= 2 white;
    # its last plank is W and the tail starts with W, so a window across the border has >= 2;
    # the last window has exactly 1 white.
    rest = ["W" if i % 2 == 0 or rng.randrange(100) < pw else "B" for i in range(n - k)]
    rest[-1] = "W"
    tail = ["W"] + ["B"] * (k - 1)
    s = rest + tail
elif mode == "firstbest":
    # the mirror of lastbest: the first window alone has exactly 1 white plank (needs k >= 4 and n > k)
    rest = ["W" if i % 2 == 0 or rng.randrange(100) < pw else "B" for i in range(n - k)]
    rest[0] = "W"
    head = ["B"] * (k - 1) + ["W"]
    s = head + rest
elif mode == "alt":
    s = ["W" if i % 2 == 0 else "B" for i in range(n)]
else:
    s = rand(n)
print(n, k)
print("".join(s))
