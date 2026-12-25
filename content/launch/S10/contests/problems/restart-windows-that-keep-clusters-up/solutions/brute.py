import sys
import itertools
from functools import lru_cache


def main():
    data = list(map(int, sys.stdin.read().split()))
    c, k = data[0], data[1]
    sizes = data[2::2]
    room = [data[2 + 2 * i] - data[3 + 2 * i] for i in range(c)]
    if min(room) == 0:
        print(-1)
        return

    @lru_cache(maxsize=None)
    def best(left):
        if not any(left):
            return 0
        answer = 10**9
        for pick in itertools.product(*[range(min(a, b) + 1) for a, b in zip(left, room)]):
            if 0 < sum(pick) <= k:
                answer = min(answer, 1 + best(tuple(a - b for a, b in zip(left, pick))))
        return answer

    print(best(tuple(sizes)))


main()
