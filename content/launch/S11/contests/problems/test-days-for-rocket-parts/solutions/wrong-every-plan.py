import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, days, a, s = data[:4]
    at = 4
    cost = []
    for _ in range(n):
        cost.append(data[at:at + days])
        at += days
    rules = [data[at + 3 * i:at + 3 * i + 3] for i in range(a)]
    at += 3 * a
    shares = [data[at + 3 * i:at + 3 * i + 3] for i in range(s)]
    best = -1
    for plan in itertools.product(range(days), repeat=n):
        if any(plan[y - 1] - plan[x - 1] < g for x, y, g in rules):
            continue
        value = sum(cost[i][plan[i]] for i in range(n))
        value += sum(w * abs(plan[u - 1] - plan[v - 1]) for u, v, w in shares)
        if best < 0 or value < best:
            best = value
    print(best)


import itertools

main()
