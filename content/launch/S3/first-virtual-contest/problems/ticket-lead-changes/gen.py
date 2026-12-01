# Args: seed total mode. Prints one input: t, then t days ("n", then a string of n letters A/B).
# total is the sum of n over all days (for 1-day modes: the single n).
# Modes:
#   small  - up to 6 tiny days of 1 to 12 sales (the brute checks these)
#   swing  - days built from blocks like ABBA / BAAB: the lead swings back and forth often
#   back   - days where the same counter keeps taking the lead back after a tie (ABAB..., BABA...)
#   many   - up to 10^4 short days whose first leaders vary (a missing reset shows)
#   runs   - long runs of one letter: few ties, big leads
#   random - random sizes and random letters
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def split(total, lo, hi):
    sizes = []
    while total > 0:
        s = min(total, rng.randint(lo, hi))
        sizes.append(s)
        total -= s
    return sizes


def letters(n, p_a):
    return "".join("A" if rng.random() < p_a else "B" for _ in range(n))


days = []
if mode == "small":
    for _ in range(rng.randint(1, 6)):
        days.append(letters(rng.randint(1, 12), rng.random()))
elif mode == "swing":
    for n in split(total, 1000, 100000):
        blocks = []
        while len(blocks) * 2 < n:
            blocks.append(rng.choice(["AB", "BA", "AB", "BA", "AA", "BB"]))
        days.append("".join(blocks)[:n])
elif mode == "back":
    for n in split(total, 1, 200000):
        first = rng.choice("AB")
        other = "B" if first == "A" else "A"
        days.append("".join(first if i % 2 == 0 else other for i in range(n)))
elif mode == "runs":
    for n in split(total, 1, 200000):
        out = []
        while len(out) < n:
            out.extend(rng.choice("AB") * rng.randint(1, 3000))
        days.append("".join(out[:n]))
else:
    sizes = split(total, 1, 20) if mode == "many" else split(total, 1, 50000)
    for n in sizes[:10**4]:
        days.append(letters(n, rng.uniform(0.3, 0.7)))
print(len(days))
print("\n".join(f"{len(d)}\n{d}" for d in days))
