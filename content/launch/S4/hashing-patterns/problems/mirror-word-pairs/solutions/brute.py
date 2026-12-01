import sys

# Plainly correct: try every pair i < j and check that word j is word i read backwards.
data = sys.stdin.read().split()
n = int(data[0])
w = data[1:1 + n]
pairs = 0
for i in range(n):
    r = w[i][::-1]
    for j in range(i + 1, n):
        if w[j] == r:
            pairs += 1
print(pairs)
