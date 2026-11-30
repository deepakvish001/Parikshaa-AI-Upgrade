# Walks over every house number from 1 to n and keeps the ones that leave no remainder when divided by 2.
# Twice the rounds of the step-2 loop, but it follows the definition of "even" word for word.
import sys

data = sys.stdin.read().split()
n = int(data[0])
kept = []
k = 1
while k <= n:
    if k % 2 == 0:
        kept.append(str(k))
    k = k + 1
print(" ".join(kept))
