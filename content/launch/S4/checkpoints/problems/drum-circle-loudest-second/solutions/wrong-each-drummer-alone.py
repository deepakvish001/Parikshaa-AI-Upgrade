import sys


def loudest_second(n, T, p):
    loud = [0] * (T + 1)
    for q in p:
        for s in range(q, T + 1, q):
            loud[s] += 1
    best = 1
    for s in range(2, T + 1):
        if loud[s] > loud[best]:
            best = s
    return best, loud[best]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*loudest_second(data[0], data[1], data[2:]))


main()
