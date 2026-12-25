import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, t = data[:3]
    total = [0]
    for x in data[3:3 + n]:
        total.append(total[-1] + x)
    best = [0] + [10 ** 18] * n
    for m in range(k):
        nxt = [10 ** 18] * (n + 1)
        for j in range(1, n + 1):
            seen = {total[j]: 1}
            cost = 0
            for i in range(j - 1, -1, -1):
                cost += seen.get(total[i] + t, 0)
                seen[total[i]] = seen.get(total[i], 0) + 1
                if best[i] + cost < nxt[j]:
                    nxt[j] = best[i] + cost
        best = nxt
    print(best[n])


main()
