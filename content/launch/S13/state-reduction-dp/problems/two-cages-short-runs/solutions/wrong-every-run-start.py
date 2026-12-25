import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, limit, p, q = data[:4]
    a = [0] + data[4::2]
    b = [0] + data[5::2]
    road = [0] * (n + 1)
    for i in range(2, n + 1):
        road[i] = road[i - 1] + abs(b[i - 1] - a[i]) + abs(a[i] - b[i])
    load = abs(a[1] - b[1])
    one, two = abs(p - a[1]) + load, abs(q - a[1]) + load
    value = [1 << 60] * (n + 1)
    for i in range(2, n + 1):
        best = min(one + abs(q - a[i]), two + abs(p - a[i])) if i - 1 <= limit else 1 << 60
        for k in range(max(2, i - limit), i):
            best = min(best, value[k] + abs(b[k - 1] - a[i]))
        value[i] = best + road[i - 1] + abs(a[i] - b[i]) - road[i]
    answer = min(value[k] for k in range(max(1, n - limit + 1), n + 1)) + road[n]
    if n <= limit:
        answer = min(answer, min(one, two) + road[n])
    print(answer)


main()
