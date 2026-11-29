import sys

# Plainly correct: for every node, climb parent by parent to the root and count the steps.
data = sys.stdin.read().split()
n = int(data[0])
par = [0, 0] + [int(x) for x in data[1:n]]
answer = []
for v in range(1, n + 1):
    steps = 0
    u = v
    while u != 1:
        u = par[u]
        steps += 1
    answer.append(steps)
print(" ".join(map(str, answer)))
