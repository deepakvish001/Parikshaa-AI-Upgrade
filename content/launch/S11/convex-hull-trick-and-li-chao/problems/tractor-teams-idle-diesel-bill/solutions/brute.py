import sys
import functools
import itertools


def main():
    data = sys.stdin.read().split()
    n, k, fee = int(data[0]), int(data[1]), int(data[2])
    power = [int(x) for x in data[3:]]

    @functools.lru_cache(maxsize=None)
    def best(left):
        if not left:
            return 0
        first, rest = left[0], left[1:]
        answer = float("inf")
        for size in range(k - 1, len(rest) + 1):
            for chosen in itertools.combinations(rest, size):
                team = [power[first]] + [power[i] for i in chosen]
                others = tuple(i for i in rest if i not in chosen)
                answer = min(answer, fee + (max(team) - min(team)) ** 2 + best(others))
        return answer

    print(best(tuple(range(n))))


main()
