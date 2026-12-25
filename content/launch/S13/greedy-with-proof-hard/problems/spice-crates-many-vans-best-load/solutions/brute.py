import sys
from functools import lru_cache


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    z, n, m = data[0], data[1], data[2]
    sizes = data[3:3 + z]
    crates = []
    at = 3 + z
    for i in range(n):
        g, v, c = data[at + 3 * i:at + 3 * i + 3]
        crates += [(sizes[g - 1], v)] * c
    vans = tuple(sorted(data[at + 3 * n:at + 3 * n + m]))
    sys.setrecursionlimit(10000)

    @lru_cache(maxsize=None)
    def best(i, rooms):
        if i == len(crates):
            return 0
        weight, value = crates[i]
        answer = best(i + 1, rooms)
        for j in range(len(rooms)):
            if rooms[j] >= weight:
                rest = tuple(sorted(rooms[:j] + (rooms[j] - weight,) + rooms[j + 1:]))
                answer = max(answer, value + best(i + 1, rest))
        return answer

    print(best(0, vans))


main()
