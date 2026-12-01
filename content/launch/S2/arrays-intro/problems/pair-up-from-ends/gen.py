# Args: seed n maxv. Prints one test: n badge numbers in 1..maxv.
# Choose an odd n to test the middle student, an even n to test a line with no middle.
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = map(int, args[:3])
rng = random.Random(seed)
a = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
