import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    group = {}
    height = {}
    for i in range(m):
        u, v, d = (int(x) for x in data[2 + 3 * i:5 + 3 * i])
        if u in height and v not in height:
            height[v] = height[u] + d
            group[v] = group[u]
        elif v in height and u not in height:
            height[u] = height[v] - d
            group[u] = group[v]
        elif u not in height:
            height[u], height[v] = 0, d
            group[u] = group[v] = i
    span = {}
    for x in height:
        low, high = span.get(group[x], (height[x], height[x]))
        span[group[x]] = (min(low, height[x]), max(high, height[x]))
    print(max([high - low for low, high in span.values()], default=0))


main()
