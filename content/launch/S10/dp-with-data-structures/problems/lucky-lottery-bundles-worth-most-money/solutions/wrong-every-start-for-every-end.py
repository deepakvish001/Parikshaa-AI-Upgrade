import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    x = [int(t) for t in data[2:n + 2]]
    v = [int(t) for t in data[n + 2:2 * n + 2]]
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        answer, value, money = best[i - 1], 0, 0
        for j in range(i - 1, -1, -1):
            value ^= x[j]
            money += v[j]
            if value >= k and best[j] + money > answer:
                answer = best[j] + money
        best[i] = answer
    print(best[n])


main()
