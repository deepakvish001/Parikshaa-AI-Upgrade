import sys


def flip_loads(n, limit, head, weight, nxt):
    # weight[i], nxt[i] belong to crate i (index 0 unused). Return the crate numbers.
    taken = []
    load = []
    total = 0
    for i in range(n):
        node = head
        for _ in range(i):
            node = nxt[node]
        load.append(node)  # viz: take
        total += weight[node]
        if total >= limit:
            while load:
                taken.append(load.pop())
            total = 0
    taken.extend(load)
    return taken


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit, head = data[0], data[1], data[2]
    weight = [0] + data[3:3 + n]
    nxt = [0] + data[3 + n:]
    print(*flip_loads(n, limit, head, weight, nxt))


main()
