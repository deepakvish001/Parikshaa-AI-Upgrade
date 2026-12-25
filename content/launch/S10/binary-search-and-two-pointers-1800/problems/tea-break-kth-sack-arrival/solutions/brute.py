import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    events = []
    for i in range(n):
        a, s, r = data[2 + 3 * i: 5 + 3 * i]
        clock, run = 0, 0
        for _ in range(k):
            if run == s:
                clock += r
                run = 0
            clock += a
            run += 1
            events.append((clock, i + 1))
    events.sort()
    print(*events[k - 1])


main()
