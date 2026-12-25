import sys
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:]]
pre = [0]
for x in a:
    pre.append(pre[-1] + x)
free = list(range(n - k + 1))
chosen = []
for _ in range(3):
    if not free:
        break
    best = max(free, key=lambda i: (pre[i + k] - pre[i], -i))
    chosen.append(best + 1)
    free = [i for i in free if abs(i - best) >= k]
print(*sorted(chosen))
