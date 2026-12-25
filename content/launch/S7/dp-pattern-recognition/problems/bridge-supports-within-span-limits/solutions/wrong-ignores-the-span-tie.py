import sys


def build_bridge(n, low, high, cost):
    # cost[i] is the price of a support at metre i, 1 <= i < n. Return (cost, spans).
    best = [None] * (n + 1)
    best[0] = (0, 0)
    queue = [0] * (n + 1)
    head = tail = 0
    for i in range(low, n + 1):
        j = i - low
        if best[j] is not None:
            while tail > head and best[queue[tail - 1]][0] >= best[j][0]:
                tail -= 1
            queue[tail] = j
            tail += 1
        while head < tail and queue[head] < i - high:
            head += 1
        if head < tail:
            money, spans = best[queue[head]]
            best[i] = (money + (cost[i] if i < n else 0), spans + 1)  # viz: place
    return best[n] if best[n] is not None else (-1, 0)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, low, high = data[0], data[1], data[2]
    money, spans = build_bridge(n, low, high, [0] + data[3:])
    if money < 0:
        print(-1)
    else:
        print(money, spans)


main()
