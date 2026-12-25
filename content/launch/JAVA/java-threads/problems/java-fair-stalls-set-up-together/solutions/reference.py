def main():
    n, p = map(int, input().split())
    parent = list(map(int, input().split()))
    cost = list(map(int, input().split()))
    kids = [[] for _ in range(n)]
    queue = []
    for i, up in enumerate(parent):
        (queue if up < 0 else kids[up]).append(i)
    value = [0] * n
    for i in queue:
        before = 0 if parent[i] < 0 else value[parent[i]]
        value[i] = (3 * before + cost[i]) % 1000000007
        queue.extend(kids[i])
    print(*value)


main()
