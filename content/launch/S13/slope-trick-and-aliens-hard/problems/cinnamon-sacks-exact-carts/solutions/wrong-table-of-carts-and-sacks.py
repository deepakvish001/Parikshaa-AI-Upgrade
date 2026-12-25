import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k, least = data[:3]
    weight = data[3:]
    inf = 10**18
    best = [0] + [inf] * n
    choice = []
    for cart in range(k):
        new, pick = [inf] * (n + 1), [0] * (n + 1)
        for end in range(1, n + 1):
            load = 0
            for start in range(end - 1, -1, -1):
                load += weight[start]
                if end - start >= least and best[start] + load * load < new[end]:
                    new[end] = best[start] + load * load
                    pick[end] = start
        best = new
        choice.append(pick)
    if best[n] >= inf:
        print(-1)
        return
    sizes, end = [], n
    for pick in reversed(choice):
        sizes.append(end - pick[end])
        end = pick[end]
    print(best[n])
    print(*reversed(sizes))


main()
