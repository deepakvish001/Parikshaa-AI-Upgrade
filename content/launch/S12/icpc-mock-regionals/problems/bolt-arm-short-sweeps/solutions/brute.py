import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L = data[0], data[1]
    a = data[2:]
    if n <= 10 and max(a) <= 4:
        from functools import lru_cache
        from itertools import combinations

        @lru_cache(maxsize=None)
        def best(i, ages):
            if i == n:
                return 0
            alive = [g for g in ages if g < L]
            result = 10**18
            for keep in range(min(len(alive), a[i]) + 1):
                for chosen in set(combinations(alive, keep)):
                    new = a[i] - keep
                    state = tuple(sorted([g + 1 for g in chosen] + [1] * new))
                    result = min(result, new + best(i + 1, state))
            return result

        print(best(0, ()))
        return
    total = 0
    for i in range(n):
        k = a[i]
        total += k
        for j in range(i, min(n, i + L)):
            k = min(k, a[j])
            if not k:
                break
            a[j] -= k
    print(total)


main()
