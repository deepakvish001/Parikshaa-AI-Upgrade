import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, h = data[0], data[1], data[2]
    w = data[3:]
    inf = 10**18
    best = [0] + [inf] * n
    answer = inf
    for trip in range(k):
        new = [inf] * (n + 1)
        for end in range(1, n + 1):
            total, top = 0, 0
            for start in range(end - 1, -1, -1):
                total += w[start]
                if w[start] <= h:
                    top = max(top, w[start])
                new[end] = min(new[end], max(best[start], total - top))
        best = new
        answer = min(answer, best[n])
    print(answer)


main()
