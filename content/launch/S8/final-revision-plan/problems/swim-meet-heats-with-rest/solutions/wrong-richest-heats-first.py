import sys

data = list(map(int, sys.stdin.read().split()))
n, k = data[0], data[1]
p, r = data[2::2], data[3::2]
chosen = []
for i in sorted(range(n), key=lambda i: -p[i]):
    if len(chosen) < k and all(not (j < i <= j + r[j] or i < j <= i + r[i]) for j in chosen):
        chosen.append(i)
print(sum(p[i] for i in chosen))
