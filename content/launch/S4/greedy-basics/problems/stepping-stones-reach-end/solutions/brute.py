import sys

# Plainly correct: mark every stone we can stand on. From each marked stone i, mark the stones
# i + 1 .. i + a[i] (capped at n). Then the last stone is marked, or the largest marked stone is the answer.
data = sys.stdin.read().split()
n = int(data[0])
a = [0] + [int(x) for x in data[1:1 + n]]
can = [False] * (n + 1)
can[1] = True
for i in range(1, n + 1):
    if can[i]:
        for j in range(i + 1, min(n, i + a[i]) + 1):
            can[j] = True
if can[n]:
    print("YES")
else:
    print(max(j for j in range(1, n + 1) if can[j]))
