import sys


def best_sale(n, k, x, v):
    # x and v are 0-based lists. Return the largest money from lucky bundles.
    low = -(1 << 60)
    size = 2
    child = [[0, 0], [0, 0]]
    top = [low, low]

    def insert(key, value):
        nonlocal size
        node = 1
        if value > top[node]:
            top[node] = value
        for bit in range(19, -1, -1):
            side = key >> bit & 1
            nxt = child[node][side]
            if not nxt:
                nxt = child[node][side] = size
                child.append([0, 0])
                top.append(low)
                size += 1
            node = nxt
            if value > top[node]:
                top[node] = value

    insert(0, 0)
    prefix = money = best = 0
    for i in range(n):
        prefix ^= x[i]
        money += v[i]
        node, found = 1, low
        for bit in range(19, -1, -1):
            side = prefix >> bit & 1
            if k >> bit & 1:
                node = child[node][side ^ 1]
            else:
                other = child[node][side ^ 1]
                if other and top[other] > found:
                    found = top[other]
                node = child[node][side]
            if not node:
                break
        if node and top[node] > found:
            found = top[node]
        if money + found > best:
            best = money + found  # viz: sell
        if found > low:
            insert(prefix, found)
    return best


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    x = [int(t) for t in data[2:n + 2]]
    v = [int(t) for t in data[n + 2:2 * n + 2]]
    print(best_sale(n, k, x, v))


main()
