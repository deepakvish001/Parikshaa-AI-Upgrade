import sys

data = list(map(int, sys.stdin.read().split()))
n, q, C = data[:3]
w = data[3:3 + n]
answer = []
for i in range(q):
    kind, a, b = data[3 + n + 3 * i:6 + n + 3 * i]
    if kind == 1:
        w[a - 1] = b
    elif kind == 2:
        answer.append((sum(w[a - 1:b]) + C - 1) // C)
    else:
        total, found = 0, -1
        for j in range(a - 1, n):
            total += w[j]
            if total > (b - 1) * C:
                found = j + 1
                break
        answer.append(found)
print(*answer)
