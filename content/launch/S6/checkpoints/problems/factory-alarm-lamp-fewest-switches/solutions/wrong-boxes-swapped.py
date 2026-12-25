import sys


def fewest_switches(n, up, kind):
    # up[i] for i = 2..n; kind[0] is about part 1. Return (value, flips).
    far = 10**9
    total = [[0, 0] for _ in range(n + 1)]
    least = [[far, far] for _ in range(n + 1)]
    cost = [0, 0]
    for v in range(n, 0, -1):
        c = kind[v - 1]
        if c == "O":
            cost = [least[v][0], total[v][1]]
        elif c == "A":
            cost = [total[v][0], least[v][1]]
        else:
            cost = [0, 1] if c == "0" else [1, 0]
        if v > 1:
            p = up[v]
            box = total[p]
            for x in (0, 1):
                box[x] += cost[x]  # viz: give
                least[p][x] = min(least[p][x], cost[x])
    now = 0 if cost[0] == 0 else 1
    return now, cost[1 - now]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    up = [0, 0] + [int(x) for x in data[1:n]]
    print(*fewest_switches(n, up, data[n]))


main()
