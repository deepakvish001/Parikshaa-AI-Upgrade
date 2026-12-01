import sys


def water_reach(n, parent):
    # Returns (largest reach, sum of all reaches). Tanks are 1..n; parent[v] = 0 for the main tank.
    # The pipe tree can be 10^5 tanks deep, so this version is iterative:
    # an order where every tank comes after its parent, then the tanks in reverse.
    children = [[] for _ in range(n + 1)]
    root = 0
    for v in range(1, n + 1):
        if parent[v] == 0:
            root = v
        else:
            children[parent[v]].append(v)
    order = [root]
    for v in order:  # the list grows while we walk it: a breadth-first order
        order.extend(children[v])
    reach = [0] * (n + 1)
    downhill = [0] * (n + 1)  # sum of the reaches of the lower children, filled before v is reached
    for v in reversed(order):
        r = 1 + downhill[v]
        reach[v] = r  # viz: done
        par = parent[v]
        if par != 0 and v > par:
            downhill[par] += r  # viz: add
    return max(reach), sum(reach)


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    parent = [0] + [int(x) for x in data[1:1 + n]]
    best, total = water_reach(n, parent)
    print(best, total)


main()
