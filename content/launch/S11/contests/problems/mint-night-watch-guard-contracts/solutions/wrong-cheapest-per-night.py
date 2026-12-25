import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    t, n = data[:2]
    lo = data[2:2 + t]
    hi = data[2 + t:2 + 2 * t]
    rest = data[2 + 2 * t:]
    offers = [rest[3 * i:3 * i + 3] for i in range(n)]
    on = [0] * t
    used = [False] * n
    fee = 0
    for x in range(t):
        while on[x] < lo[x]:
            pick = None
            for i, (l, r, c) in enumerate(offers):
                if not used[i] and l - 1 <= x < r and all(on[y] < hi[y] for y in range(l - 1, r)):
                    if pick is None or c < offers[pick][2]:
                        pick = i
            if pick is None:
                print(-1)
                return
            used[pick] = True
            l, r, c = offers[pick]
            fee += c
            for y in range(l - 1, r):
                on[y] += 1
    print(fee)


main()
