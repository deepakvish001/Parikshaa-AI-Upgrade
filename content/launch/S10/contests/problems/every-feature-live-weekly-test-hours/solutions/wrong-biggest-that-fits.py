import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
cap = data[2:9]
hours = data[9:9 + n]
rest = data[9 + n:]
need = [set() for _ in range(n)]
for j in range(m):
    need[rest[2 * j + 1] - 1].add(rest[2 * j] - 1)
done = set()
day, used = 0, 0
while len(done) < n:
    ready = [i for i in range(n) if i not in done and need[i] <= done and used + hours[i] <= cap[day % 7]]
    if not ready:
        day, used = day + 1, 0
        continue
    pick = max(ready, key=lambda i: hours[i])
    done.add(pick)
    used += hours[pick]
print(day + 1)
