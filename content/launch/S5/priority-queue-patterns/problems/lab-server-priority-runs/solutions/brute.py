import sys

# Brute force: simulate the server. Each time it is free, look at every job that has arrived
# and not run yet, and pick the best by (priority high, arrival early, id small).
data = sys.stdin.read().split()
n = int(data[0])
jobs = [(int(data[1 + 3 * i]), int(data[2 + 3 * i]), int(data[3 + 3 * i])) for i in range(n)]
ran = [False] * n
t = 0
wait = 0
order = []
for _ in range(n):
    ready = [i for i in range(n) if not ran[i] and jobs[i][0] <= t]
    if not ready:
        t = min(jobs[i][0] for i in range(n) if not ran[i])
        ready = [i for i in range(n) if not ran[i] and jobs[i][0] <= t]
    i = min(ready, key=lambda x: (-jobs[x][2], jobs[x][0], x))
    ran[i] = True
    wait += t - jobs[i][0]
    t += jobs[i][1]
    order.append(i + 1)
print(" ".join(map(str, order)))
print(wait)
