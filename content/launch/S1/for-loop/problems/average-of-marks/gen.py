# Args: seed nlo nhi mlo mhi. Prints n (nlo <= n <= nhi) on line 1 and n marks (mlo..mhi) on line 2.
# Rounding-tie rule: the exact average is total / n. If total * 1000 / n is a whole number that ends
# in 5, the value sits exactly half way between two 2-decimal answers, and languages may round it
# differently. Such a list is thrown away and a new one is drawn.
import random
import sys

args = sys.stdin.readline().split()
seed, nlo, nhi, mlo, mhi = (int(x) for x in args[:5])
rng = random.Random(seed)
n = rng.randint(nlo, nhi)


def tie(total):
    return (total * 1000) % n == 0 and (total * 1000 // n) % 10 == 5


while True:
    marks = [rng.randint(mlo, mhi) for _ in range(n)]
    if not tie(sum(marks)):
        break
print(n)
print(*marks)
