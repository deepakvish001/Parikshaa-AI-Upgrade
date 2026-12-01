import sys

# Plainly correct: try every triple of stalls i < j < k.
data = sys.stdin.read().split()
n, T = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ways = 0
for i in range(n):
    for j in range(i + 1, n):
        for k in range(j + 1, n):
            if a[i] + a[j] + a[k] == T:
                ways += 1
print(ways)
