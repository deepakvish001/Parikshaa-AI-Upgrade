import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [0] + data[1:n + 1]
    cost = [0] + data[n + 1:]
    loop = [False] * (n + 1)
    for v in range(1, n + 1):
        x = to[v]
        for _ in range(n):
            if x == v:
                loop[v] = True
                break
            x = to[x]
    fed = [False] * (n + 1)
    tail_in = [False] * (n + 1)
    for i in range(1, n + 1):
        fed[to[i]] = True
        if not loop[i]:
            tail_in[to[i]] = True
    pulses = total = 0
    done = [False] * (n + 1)
    for v in range(1, n + 1):
        if not fed[v]:
            pulses += 1
            total += cost[v]
        elif loop[v] and not done[v]:
            x, cheapest, open_loop = v, cost[v], True
            while not done[x]:
                done[x] = True
                cheapest = min(cheapest, cost[x])
                if tail_in[x]:
                    open_loop = False
                x = to[x]
            if open_loop:
                pulses += 1
                total += cheapest
    print(pulses, total)


main()
