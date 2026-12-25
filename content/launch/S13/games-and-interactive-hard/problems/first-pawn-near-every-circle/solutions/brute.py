import sys
from functools import lru_cache


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    near = [1 << i for i in range(n)]
    for i in range(1, n):
        p = data[i] - 1
        near[i] |= 1 << p
        near[p] |= 1 << i
    full = (1 << n) - 1

    @lru_cache(None)
    def asha_wins(white, black, asha_moves):
        if any(circle & ~black == 0 for circle in near):
            return False
        empty = full & ~(white | black)
        if empty == 0:
            return True
        for i in range(n):
            if empty >> i & 1:
                if asha_moves:
                    if asha_wins(white | 1 << i, black, False):
                        return True
                elif not asha_wins(white, black | 1 << i, True):
                    return False
        return not asha_moves

    print(sum(asha_wins(1 << i, 0, False) for i in range(n)))


main()
