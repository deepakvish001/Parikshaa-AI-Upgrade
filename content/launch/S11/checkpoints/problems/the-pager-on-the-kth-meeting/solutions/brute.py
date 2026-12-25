import sys


def main():
    from fractions import Fraction
    data = list(map(int, sys.stdin.read().split()))
    n, L, k = data[:3]
    x = data[3:3 + n]
    v = data[3 + n:]
    moments = []
    for i in range(n):
        for j in range(n):
            if v[j] <= v[i]:
                continue
            gap = (x[i] - x[j]) % L
            if gap == 0:
                gap = L
            for lap in range(k):
                moments.append(Fraction(gap + lap * L, v[j] - v[i]))
    if not moments:
        print(-1)
        return
    moments.sort()
    t = moments[k - 1]
    print(-(-t.numerator // t.denominator))


main()
