import sys

# Bug: halves until n is 0 instead of 1, so it counts one step too many (it counts the bits of n).
data = sys.stdin.read().split()
t = int(data[0])
answers = []
for i in range(t):
    n = int(data[1 + i])
    steps = 0
    while n > 0:
        n //= 2
        steps += 1
    answers.append(str(steps))
print("\n".join(answers))
