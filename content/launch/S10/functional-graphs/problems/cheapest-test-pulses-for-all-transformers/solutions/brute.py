import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [x - 1 for x in data[1:n + 1]]
    cost = data[n + 1:]
    best = None
    for mask in range(1, 1 << n):
        seen = set()
        pay = used = 0
        for i in range(n):
            if mask >> i & 1:
                pay += cost[i]
                used += 1
                x = i
                for _ in range(n):
                    seen.add(x)
                    x = to[x]
        if len(seen) == n and (best is None or pay < best[0]):
            best = (pay, used)
    print(best[1], best[0])


main()
