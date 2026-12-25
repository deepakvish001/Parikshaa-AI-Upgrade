import sys
import itertools

def main():
    data = sys.stdin.read().split()
    n, k, c = map(int, data[:3])
    units = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
    memo = {}

    def best(mask, left):
        if left == 0:
            return 0
        key = (mask, left)
        if key in memo:
            return memo[key]
        free = [i for i in range(n) if not mask >> i & 1]
        if not free:
            return 0
        first = free[0]
        value = best(mask | 1 << first, left)
        same = [i for i in free[1:] if units[i][0] == units[first][0]]
        for rest in itertools.combinations(same, k - 1):
            group = (first,) + rest
            used = mask
            for i in group:
                used |= 1 << i
            value = max(value, min(units[i][1] for i in group) + best(used, left - 1))
        memo[key] = value
        return value

    print(sum(p for _, p in units) - best(0, c))


main()
