# Presses one button at a time: divide when k divides n, otherwise press -1. Each press is one round,
# so it is as slow as the answer is big. It is only run on tests with small answers.
import sys

data = sys.stdin.read().split()
t = int(data[0])
for i in range(t):
    n, k = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    steps = 0
    while n > 0:
        if n % k == 0:
            n //= k
        else:
            n -= 1
        steps += 1
    print(steps)
