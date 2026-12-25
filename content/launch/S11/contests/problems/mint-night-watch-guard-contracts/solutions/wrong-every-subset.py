import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    t, n = data[:2]
    lo = data[2:2 + t]
    hi = data[2 + t:2 + 2 * t]
    rest = data[2 + 2 * t:]
    offers = [rest[3 * i:3 * i + 3] for i in range(n)]
    answer = -1
    for mask in range(1 << n):
        on = [0] * t
        fee = 0
        for i in range(n):
            if mask >> i & 1:
                l, r, c = offers[i]
                fee += c
                for night in range(l - 1, r):
                    on[night] += 1
        if all(lo[x] <= on[x] <= hi[x] for x in range(t)):
            if answer < 0 or fee < answer:
                answer = fee
    print(answer)


main()
