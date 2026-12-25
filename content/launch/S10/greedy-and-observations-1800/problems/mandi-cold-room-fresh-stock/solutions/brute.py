import sys
from functools import lru_cache
from itertools import product


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, life, cap = d[:3]
    a = d[3:3 + n]
    b = d[3 + n:]

    @lru_cache(maxsize=None)
    def best(day, room):
        if day == n:
            return 0
        have = (a[day],) + room
        answer = 0
        for sold in product(*[range(x + 1) for x in have]):
            if sum(sold) > b[day]:
                continue
            left = [x - y for x, y in zip(have, sold)]
            keep = left[:life - 1]
            for kept in product(*[range(x + 1) for x in keep]):
                if sum(kept) <= cap:
                    answer = max(answer, sum(sold) + best(day + 1, kept))
        return answer

    print(best(0, ()))


main()
