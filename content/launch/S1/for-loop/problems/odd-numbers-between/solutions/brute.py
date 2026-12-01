# Walks every number from a to b, one by one, and keeps the ones that leave 1 when divided by 2.
# Twice the rounds of the step-2 loop, and it never needs to work out the first odd number.
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
odds = []
for i in range(a, b + 1):
    if i % 2 == 1:
        odds.append(str(i))
print(" ".join(odds))
