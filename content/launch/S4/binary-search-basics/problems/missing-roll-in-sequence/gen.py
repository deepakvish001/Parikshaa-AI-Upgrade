# Args: seed n miss. Prints one test: n, then the numbers 1..n+1 in increasing order with the
# number `miss` left out. miss = 0 picks a random missing number in 1..n+1.
# With n = 10^5 the line is about 590 KB, inside the 900 KB cap.
import random
import sys

args = sys.stdin.readline().split()
seed, n, miss = int(args[0]), int(args[1]), int(args[2])
rng = random.Random(seed)
if miss <= 0:
    miss = rng.randint(1, n + 1)
a = [v for v in range(1, n + 2) if v != miss]
print(n)
print(" ".join(map(str, a)))
