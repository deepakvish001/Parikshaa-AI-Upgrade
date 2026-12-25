import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, g = data[:3]
    need = data[3:]
    inf = 10 ** 18
    best = [0] + [inf] * n
    answer = inf
    for used in range(1, k + 1):
        now = [inf] * (n + 1)
        for end in range(1, n + 1):
            for start in range(0, end - g + 1):
                if best[start] < inf:
                    now[end] = min(now[end], max(best[start], sum(need[start:end])))
        answer = min(answer, now[n])
        best = now
    print(answer)


main()
