import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, ropes = data[0], data[1]
    worth = data[2:n + 2]
    near = [[] for _ in range(n)]
    for i, p in enumerate(data[n + 2:], 1):
        near[i].append(p - 1)
        near[p - 1].append(i)
    answer = []
    for start in range(n):
        came = [-1] * n
        order = [start]
        for v in order:
            for u in near[v]:
                if u != came[v]:
                    came[u] = v
                    order.append(u)
        old = [0] * n
        for level in range(min(ropes, 16) + 1):
            new = [0] * n
            for v in reversed(order):
                total, gain = worth[v], 0
                for u in near[v]:
                    if u != came[v]:
                        total += old[u]
                        gain = max(gain, new[u] - old[u])
                new[v] = total + gain
            old = new
        answer.append(old[start])
    print(*answer)


main()
