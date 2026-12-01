import sys

# Brute force: dynamic programming over the props.
# cost[j][u] = the least money to buy exactly j props using exactly u cards,
# among the props seen so far. Each prop is skipped, bought at full price, or bought
# with a card. The answer is the largest j with some cost[j][u] <= budget, u <= k.


def most_props(full, card, k, budget):
    INF = float("inf")
    n = len(full)
    cost = [[INF] * (k + 1) for _ in range(n + 1)]
    cost[0][0] = 0
    for i in range(n):
        for j in range(i, -1, -1):
            for u in range(k, -1, -1):
                if cost[j][u] == INF:
                    continue
                cost[j + 1][u] = min(cost[j + 1][u], cost[j][u] + full[i])
                if u + 1 <= k:
                    cost[j + 1][u + 1] = min(cost[j + 1][u + 1], cost[j][u] + card[i])
    best = 0
    for j in range(n + 1):
        if min(cost[j]) <= budget:
            best = j
    return best


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k, m = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    full = [int(data[pos + 2 * j]) for j in range(n)]
    card = [int(data[pos + 2 * j + 1]) for j in range(n)]
    pos += 2 * n
    out.append(str(most_props(full, card, k, m)))
print("\n".join(out))
