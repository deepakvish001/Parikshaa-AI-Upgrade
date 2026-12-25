# Args: seed n mode. Prints one test: n, then a string of n letters from a, b, c.
# mode (the string):
#   rand   - every letter uniform from a, b, c
#   perm   - blocks that are random orders of "abc", then a few letters changed: many tied stretches,
#            and the count passes 2^31 - 1 for large n
#   cyc    - "abc" repeated, cut to n letters (the most tied stretches: about n^2 / 6)
#   drift  - runs of 1 letter, each run 1..2000 long: the differences between the counts move far
#            from 0 (catches packing the 2 differences into 1 number with too small a factor)
#   pack   - 1000 c, then 1 a, then random letters: the prefix (1, -1000) shares the key 0 with the
#            empty prefix when the pair is packed as d1 * 1000 + d2
#   skew   - mostly 'a', with a rare 'b' or 'c': few or no tied stretches
#   two    - only 'a' and 'b': no tied stretch at all, the answer is 0
#   one    - only 1 letter: the answer is 0
#   mirror - blocks a^k b^k c^k in random letter order, k in 1..50: the differences take both signs
#            (catches keys that fold them together: abs values, sorted counts, d1 ^ d2, d1 + d2)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)

if mode == "rand":
    s = [rng.choice("abc") for _ in range(n)]
elif mode == "perm":
    s = []
    while len(s) < n:
        block = list("abc")
        rng.shuffle(block)
        s.extend(block)
    s = s[:n]
    for _ in range(max(1, n // 1000)):
        s[rng.randrange(n)] = rng.choice("abc")
elif mode == "cyc":
    s = list(("abc" * (n // 3 + 1))[:n])
elif mode == "drift":
    s = []
    while len(s) < n:
        s.extend(rng.choice("abc") * rng.randint(1, 2000))
    s = s[:n]
elif mode == "pack":
    s = list("c" * 1000 + "a") + [rng.choice("abc") for _ in range(max(0, n - 1001))]
    s = s[:n]
elif mode == "skew":
    s = [rng.choice("bc") if rng.random() < 0.05 else "a" for _ in range(n)]
elif mode == "two":
    s = [rng.choice("ab") for _ in range(n)]
elif mode == "one":
    s = [rng.choice("abc")] * n
elif mode == "mirror":
    s = []
    while len(s) < n:
        k = rng.randint(1, 50)
        for ch in rng.sample("abc", 3):
            s.extend(ch * k)
    s = s[:n]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n{''.join(s)}\n")
