import sys

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
cap = data[2:9]
hours = data[9:9 + n]
rest = data[9 + n:]
need = [0] * n
for j in range(m):
    need[rest[2 * j + 1] - 1] |= 1 << (rest[2 * j] - 1)
full = (1 << n) - 1
seen = {0}
day = 0
while full not in seen:
    fresh = set()
    for mask in seen:
        ready = 0
        for i in range(n):
            if not mask >> i & 1 and need[i] & mask == need[i]:
                ready |= 1 << i
        sub = ready
        while sub:
            if sum(hours[i] for i in range(n) if sub >> i & 1) <= cap[day % 7]:
                fresh.add(mask | sub)
            sub = (sub - 1) & ready
    if len(fresh) > 4000:
        fresh = set(sorted(fresh, key=lambda x: -bin(x).count("1"))[:200])
    seen |= fresh
    day += 1
print(day)
