import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    before = [[] for _ in range(n + 1)]
    for i in range(m):
        before[int(data[3 + 2 * i])].append(int(data[2 + 2 * i]))
    opened = [False] * (n + 1)
    order = []
    rounds = 0
    last_round = 0
    while True:
        rounds += 1
        moved = False
        for g in range(1, n + 1):
            if not opened[g] and all(opened[u] for u in before[g]):
                opened[g] = True
                order.append(g)
                moved = True
                last_round = rounds
        if not moved:
            break
    if len(order) < n:
        print(-1)
    else:
        print(last_round)
        print(*order)


main()
