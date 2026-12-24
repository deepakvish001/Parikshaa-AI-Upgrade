import sys


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    t = [int(x) for x in data[3:]]
    big = 10**18
    prev = [0] + [big] * n
    answer = big
    for _ in range(min(k, n)):
        now = [0] + [big] * n
        for i in range(1, n + 1):
            block = 0
            for length in range(1, min(m, i) + 1):
                block += t[i - length]
                now[i] = min(now[i], max(prev[i - length], block))
        answer = min(answer, now[n])
        prev = now
    print(answer if answer < big else -1)


main()
