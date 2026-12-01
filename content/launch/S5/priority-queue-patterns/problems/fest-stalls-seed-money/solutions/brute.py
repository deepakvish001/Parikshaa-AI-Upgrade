import sys
from itertools import permutations

# Brute force: try every order of every set of at most k stalls, and keep the best final money
# among the orders that are allowed (each stall needs at most the money in hand when it starts).
data = sys.stdin.read().split()
n, k, w = int(data[0]), int(data[1]), int(data[2])
c = [int(x) for x in data[3:3 + n]]
p = [int(x) for x in data[3 + n:3 + 2 * n]]
best = w


def go(money, used, left):
    global best
    best = max(best, money)
    if left == 0:
        return
    for i in range(n):
        if not used >> i & 1 and c[i] <= money:
            go(money + p[i], used | 1 << i, left - 1)


go(w, 0, k)
print(best)
