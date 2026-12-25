import sys


def widest_generation(n, weight, parent):
    # weight[i] and parent[i] belong to panda i (index 0 unused). Return (generation, gap).
    gen = [0] * (n + 1)
    low, high = [weight[1]], [weight[1]]
    gen[1] = 1
    for i in range(2, n + 1):
        g = gen[parent[i]] + 1
        gen[i] = g
        if g > len(low):
            low.append(weight[i])
            high.append(weight[i])
        low[g - 1] = min(low[g - 1], weight[i])
        high[g - 1] = max(high[g - 1], weight[i])  # viz: place
    best = 0
    for g in range(1, len(low)):
        if high[g] - low[g] > high[best] - low[best]:
            best = g
    return best + 1, high[best] - low[best]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    weight = [0] + [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:]]
    print(*widest_generation(n, weight, parent))


main()
