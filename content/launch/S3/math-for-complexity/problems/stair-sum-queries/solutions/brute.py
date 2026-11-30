import sys

# Plainly correct: add the steps one by one. Slow for big n, so it is held only to tests with small n.
data = sys.stdin.read().split()
t = int(data[0])
answers = []
for i in range(t):
    n = int(data[1 + i])
    total = 0
    for step in range(1, n + 1):
        total += step
    answers.append(str(total))
print("\n".join(answers))
