import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    wish = [0] + data[1:n + 1]
    minute = [0, wish[1]]
    total = 0
    for v in range(2, n + 1):
        p, low, high = data[n + 1 + 3 * (v - 2):n + 4 + 3 * (v - 2)]
        minute.append(min(max(wish[v], minute[p] + low), minute[p] + high))
        total += abs(minute[v] - wish[v])
    print(total)


main()
