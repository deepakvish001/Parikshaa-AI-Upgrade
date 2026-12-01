import heapq
import sys


# Lets the strongest helper choose first, taking the best-paying chore he can do; weak helpers
# then find the easy chores already taken.
def best_pay(r, p, s):
    chores = sorted(zip(r, p), reverse=True)
    helpers = sorted(s, reverse=True)
    taken = [False] * len(chores)
    total = 0
    by_pay = sorted(range(len(chores)), key=lambda i: -chores[i][1])
    for strength in helpers:
        for i in by_pay:
            if not taken[i] and chores[i][0] <= strength:
                taken[i] = True
                total += chores[i][1]
                break
    return total


data = sys.stdin.buffer.read().split()
n, m = int(data[0]), int(data[1])
r = [int(x) for x in data[2:2 + n]]
p = [int(x) for x in data[2 + n:2 + 2 * n]]
s = [int(x) for x in data[2 + 2 * n:2 + 2 * n + m]]
print(best_pay(r, p, s))
