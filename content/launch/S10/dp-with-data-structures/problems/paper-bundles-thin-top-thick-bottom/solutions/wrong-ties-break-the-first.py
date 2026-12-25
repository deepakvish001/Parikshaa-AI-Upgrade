import sys
from bisect import bisect_right


def count_bindings(n, t):
    mod = 1000000007
    starts = []
    running = [0]
    taller = []
    ways = [1] + [0] * n
    for i in range(1, n + 1):
        x = t[i - 1]
        while starts and t[starts[-1] - 1] >= x:
            starts.pop()
            running.pop()
        while taller and t[taller[-1] - 1] <= x:
            taller.pop()
        wall = taller[-1] if taller else 0
        first = bisect_right(starts, wall)
        ways[i] = (running[len(starts)] - running[first]) % mod  # viz: take
        starts.append(i)
        running.append((running[-1] + ways[i - 1]) % mod)
        taller.append(i)
    return ways[n]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(count_bindings(data[0], data[1:]))


main()
