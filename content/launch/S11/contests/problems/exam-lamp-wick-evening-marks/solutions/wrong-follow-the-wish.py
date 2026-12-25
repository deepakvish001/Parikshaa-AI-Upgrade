import sys

data = list(map(int, sys.stdin.read().split()))
x = data[1]
marks, cost = [x], 0
for i in range(3, len(data) - 3, 4):
    t, w, lo, hi = data[i:i + 4]
    x = min(max(t, x + lo), x + hi)
    cost += w * abs(x - t)
    marks.append(x)
print(cost)
print(*marks)
