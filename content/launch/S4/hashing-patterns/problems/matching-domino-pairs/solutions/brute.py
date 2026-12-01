import sys

# Plainly correct: try every pair i < j and check both ways of turning tile j.
data = sys.stdin.read().split()
n = int(data[0])
t = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
pairs = 0
for i in range(n):
    for j in range(i + 1, n):
        if t[i] == t[j] or t[i] == (t[j][1], t[j][0]):
            pairs += 1
print(pairs)
