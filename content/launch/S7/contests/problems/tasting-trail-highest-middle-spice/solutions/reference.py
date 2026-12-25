import sys


def best_middle(n, s, lanes):
    # s[i] is the spice of counter i (1-based, s[0] unused); lanes holds pairs (u, v) with u < v.
    # Return the largest middle spice over trails from 1 to n, or -1.
    into = [[] for _ in range(n + 1)]
    for u, v in lanes:
        into[v].append(u)
    reach = [False] * (n + 1)
    reach[1] = True
    for v in range(2, n + 1):
        reach[v] = any(reach[u] for u in into[v])
    if not reach[n]:
        return -1
    levels = sorted(set(s[1:]))
    low, high = 0, len(levels) - 1
    far = -10 ** 9
    while low < high:
        mid = (low + high + 1) // 2
        x = levels[mid]
        total = [far] * (n + 1)
        total[1] = 1 if s[1] >= x else -1
        for v in range(2, n + 1):
            best = far
            for u in into[v]:
                if total[u] > best:
                    best = total[u]
            if best > far:
                total[v] = best + (1 if s[v] >= x else -1)  # viz: reach
        if total[n] > 0:  # viz: ask
            low = mid
        else:
            high = mid - 1
    return levels[low]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    s = [0] + [int(x) for x in data[2:n + 2]]
    rest = [int(x) for x in data[n + 2:]]
    lanes = list(zip(rest[0::2], rest[1::2]))
    print(best_middle(n, s, lanes))


main()
