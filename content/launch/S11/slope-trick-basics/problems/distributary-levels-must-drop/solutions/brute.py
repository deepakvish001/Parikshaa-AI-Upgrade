import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a = data[1:n + 1]
    rest = data[n + 1:]
    drop = sum(rest[1::2])
    low = min(a) - drop
    high = max(a) + drop
    size = high - low + 1
    table = [[abs(low + k - a[i]) for k in range(size)] for i in range(n)]
    for i in range(n - 1, 0, -1):
        feeder, d = rest[2 * i - 2] - 1, rest[2 * i - 1]
        running = 10**18
        best = []
        for value in table[i]:
            running = min(running, value)
            best.append(running)
        for k in range(size):
            table[feeder][k] += best[k - d] if k >= d else 10**18
    print(min(table[0]))


main()
