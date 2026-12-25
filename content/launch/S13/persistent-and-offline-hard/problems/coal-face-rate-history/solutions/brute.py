import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, t, q = data[:3]
    rate = [0] * n
    base = 3 + 3 * t
    asks = [data[base + 4 * j:base + 4 * j + 4] for j in range(q)]
    answer = [0] * q
    for hour in range(1, t + 1):
        l, r, v = data[3 * hour:3 * hour + 3]
        for i in range(l - 1, r):
            rate[i] = v
        for j, (x, y, a, b) in enumerate(asks):
            if a <= hour <= b:
                answer[j] += sum(rate[x - 1:y])
    print("\n".join(map(str, answer)))


main()
