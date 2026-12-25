import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, start = data[0], data[1]
    leaks = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]

    sys.setrecursionlimit(20000)

    def go(at, left, time):
        if not left:
            return 0
        best = 10 ** 18
        for i in list(left):
            p, w = leaks[i]
            if any(j != i and min(at, p) <= leaks[j][0] <= max(at, p) for j in left):
                continue
            t = time + abs(p - at) + 1
            left.remove(i)
            v = t * w + go(p, left, t)
            left.add(i)
            if v < best:
                best = v
        return best

    print(go(start, set(range(n)), 0))


main()
