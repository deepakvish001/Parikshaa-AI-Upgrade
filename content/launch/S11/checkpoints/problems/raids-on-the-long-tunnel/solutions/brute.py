import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    w, q = next(data), next(data)
    can = [True] * w
    now, out = 0, []
    for _ in range(q):
        t, l, r = next(data), next(data), next(data)
        while now < t:
            can = [any(can[max(0, x - 1) : x + 2]) for x in range(w)]
            now += 1
        for x in range(l - 1, r):
            can[x] = False
        out.append(sum(can))
    print(*out)


main()
