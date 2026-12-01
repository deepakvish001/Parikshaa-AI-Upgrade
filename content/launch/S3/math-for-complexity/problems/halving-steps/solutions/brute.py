import sys

# Plainly correct: find the largest power of two that is at most n, counting the doublings.
data = sys.stdin.read().split()
t = int(data[0])
answers = []
for i in range(t):
    n = int(data[1 + i])
    power, count = 1, 0
    while power * 2 <= n:
        power *= 2
        count += 1
    answers.append(str(count))
print("\n".join(answers))
