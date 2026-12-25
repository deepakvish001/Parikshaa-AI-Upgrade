import sys


def cheapest_pulses(n, to, cost):
    # to[i] and cost[i] for i = 1..n. Return (pulses, total cost).
    fed = [False] * (n + 1)
    for i in range(1, n + 1):
        fed[to[i]] = True
    seen = [False] * (n + 1)
    pulses = total = 0
    done = [0] * (n + 1)
    for start in range(1, n + 1):
        x = start
        while not done[x]:
            done[x] = start
            x = to[x]
        if done[x] == start:
            y = to[x]
            cheapest = cost[x]
            seen_loop = [x]
            while y != x:
                cheapest = min(cheapest, cost[y])
                seen_loop.append(y)
                y = to[y]
            pulses += 1
            total += cheapest
            for y in seen_loop:
                seen[y] = True
    for start in range(1, n + 1):
        if not fed[start]:
            pulses += 1
            total += cost[start]
            x = start
            while not seen[x]:
                seen[x] = True  # viz: tail
                x = to[x]
    for start in range(1, n + 1):
        if not seen[start]:
            cheapest = cost[start]
            x = start
            while not seen[x]:
                seen[x] = True  # viz: loop
                cheapest = min(cheapest, cost[x])
                x = to[x]
            pulses += 1
            total += cheapest
    return pulses, total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [0] + data[1:n + 1]
    cost = [0] + data[n + 1:]
    print(*cheapest_pulses(n, to, cost))


main()
