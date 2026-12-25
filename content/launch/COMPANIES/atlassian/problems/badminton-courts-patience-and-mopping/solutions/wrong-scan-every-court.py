import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, c = data[:3]
    ready = [0] * k
    out = []
    for i in range(n):
        a, d, p = data[3 + 3 * i: 6 + 3 * i]
        court = -1
        for j in range(k):
            if ready[j] <= a:
                court = j
                break
        if court < 0:
            best = 0
            for j in range(k):
                if ready[j] < ready[best]:
                    best = j
            if ready[best] - a <= p:
                court = best
        if court < 0:
            out.append(0)
        else:
            ready[court] = max(a, ready[court]) + d + c
            out.append(court + 1)
    print(*out)


main()
