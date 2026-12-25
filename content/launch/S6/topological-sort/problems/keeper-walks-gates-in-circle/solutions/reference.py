import sys


def keeper_rounds(n, rules):
    # Return (rounds, order), or (-1, []) if some gate can never be opened.
    after = [[] for _ in range(n + 1)]
    waiting = [0] * (n + 1)
    for u, v in rules:
        after[u].append(v)
        waiting[v] += 1
    ahead = [g for g in range(1, n + 1) if waiting[g] == 0]
    behind = []
    order = []
    rounds = 1
    while ahead or behind:
        if not ahead:
            ahead, behind = behind, ahead
            rounds += 1
        g = heapq.heappop(ahead)
        order.append(g)  # viz: open
        for v in after[g]:
            waiting[v] -= 1
            if waiting[v] == 0:
                heapq.heappush(ahead if v > g else behind, v)
    if len(order) < n:
        return -1, []
    return rounds, order


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    rules = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    rounds, order = keeper_rounds(n, rules)
    print(rounds)
    if rounds != -1:
        print(*order)


import heapq

main()
