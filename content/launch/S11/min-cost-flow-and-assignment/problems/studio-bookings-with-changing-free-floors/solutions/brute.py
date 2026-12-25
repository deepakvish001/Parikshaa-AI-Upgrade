import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    d, k = data[0], data[1]
    left = data[2:2 + d]
    reqs = [data[2 + d + 3 * i: 5 + d + 3 * i] for i in range(k)]
    best = [0]

    def go(i, got):
        if i == k:
            best[0] = max(best[0], got)
            return
        go(i + 1, got)
        l, r, fee = reqs[i]
        if all(left[t] > 0 for t in range(l - 1, r)):
            for t in range(l - 1, r):
                left[t] -= 1
            go(i + 1, got + fee)
            for t in range(l - 1, r):
                left[t] += 1

    go(0, 0)
    print(best[0])


main()
