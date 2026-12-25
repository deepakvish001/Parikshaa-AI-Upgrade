import sys
from fractions import Fraction
from functools import lru_cache

M = 998244353


def main():
    data = list(map(int, sys.stdin.read().split()))
    for t in range(data[0]):
        n, g, k, j = data[1 + 4 * t:5 + 4 * t]
        answer = []
        for back in (True, False):
            @lru_cache(maxsize=None)
            def go(done, got):
                if done == k:
                    return Fraction(int(got == j))
                gifts = g if back else g - got
                total = n if back else n - done
                result = Fraction(0)
                if gifts > 0:
                    result += Fraction(gifts, total) * go(done + 1, got + 1)
                if total - gifts > 0:
                    result += Fraction(total - gifts, total) * go(done + 1, got)
                return result

            p = go(0, 0)
            answer.append(p.numerator * pow(p.denominator, -1, M) % M)
        print(*answer)


main()
