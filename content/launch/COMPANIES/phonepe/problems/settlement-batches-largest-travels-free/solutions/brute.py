import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, a = data[0], data[1], data[2:]
    big = 10**18
    best = [0] + [big] * n
    answer = big
    for _ in range(k):
        now = [big] * (n + 1)
        for i in range(1, n + 1):
            for j in range(i - 1, -1, -1):
                load = sum(sorted(a[j:i])[:-2])
                now[i] = min(now[i], max(best[j], load))
        best = now
        answer = min(answer, best[n])
    print(answer)


main()
