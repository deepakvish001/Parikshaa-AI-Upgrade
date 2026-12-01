# Args: seed n mode. Prints one test.
# Modes:
#   small  - amounts 1..30, T from a random subset half the time (brute can check it)
#   yes    - amounts up to 10^9, T is the total of a random non-empty subset
#   no     - amounts up to 10^9, T is a random value that no subset makes
#   big    - amounts near 10^9 and T the total of a big subset, far past 2^31
#   greedy - T is made by some subset, but taking the largest amounts first fails
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "yes"
rng = random.Random(seed)
TOP = 2 * 10 ** 10


def all_sums(a):
    sums = [0]
    for x in a:
        sums += [s + x for s in sums]
    return set(sums)


def greedy(a, t):
    left = t
    for x in sorted(a, reverse=True):
        if x <= left:
            left -= x
    return left == 0


def subset_total(a):
    while True:
        pick = [x for x in a if rng.random() < 0.5]
        if pick:
            return sum(pick)


while True:
    if mode == "small":
        a = [rng.randint(1, 30) for _ in range(n)]
        t = subset_total(a) if rng.random() < 0.5 else rng.randint(1, sum(a) + 5)
        break
    if mode == "big":
        a = [rng.randint(9 * 10 ** 8, 10 ** 9) for _ in range(n)]
        t = sum(sorted(a)[: max(3, n - rng.randint(0, 3))])
        break
    a = [rng.randint(1, 10 ** 9) for _ in range(n)]
    if mode == "yes":
        t = subset_total(a)
        break
    if mode == "no":
        sums = all_sums(a)
        t = rng.randint(1, min(TOP, sum(a) + 10 ** 9))
        if t not in sums:
            break
    if mode == "greedy":
        t = subset_total(a)
        if not greedy(a, t):
            break
print(n, t)
print(" ".join(map(str, a)))
