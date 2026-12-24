import sys


def cheapest_tolls(n, k, parent, toll, price, trips):
    # parent[i], toll[i], price[i] are for towns 2..n. trips is a list of (u, v).
    size = [1] * (n + 1)
    heavy = [0] * (n + 1)
    for i in range(n, 1, -1):
        p = parent[i]
        size[p] += size[i]
        if heavy[p] == 0 or size[i] > size[heavy[p]]:
            heavy[p] = i
    head = [1] * (n + 1)
    for i in range(2, n + 1):
        p = parent[i]
        head[i] = head[p] if heavy[p] == i else i
    mark = [0] * (n + 1)
    for u, v in trips:
        a, b = u, v
        while head[a] != head[b]:
            if head[a] > head[b]:
                a = parent[head[a]]
            else:
                b = parent[head[b]]
        mark[u] += 1
        mark[v] += 1
        mark[min(a, b)] -= 2
    total = 0
    savings = []
    for i in range(n, 1, -1):
        mark[parent[i]] += mark[i]
        total += mark[i] * toll[i]
        savings.append(max(0, mark[i] * toll[i] - price[i]))  # viz: road
    savings = [x for x in savings if x]
    return total - sum(savings[:k])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[2]
    end = 3 + 3 * (n - 1)
    parent = [0, 0] + data[3:end:3]
    toll = [0, 0] + data[4:end:3]
    price = [0, 0] + data[5:end:3]
    trips = list(zip(data[end::2], data[end + 1::2]))
    print(cheapest_tolls(n, k, parent, toll, price, trips))


main()
