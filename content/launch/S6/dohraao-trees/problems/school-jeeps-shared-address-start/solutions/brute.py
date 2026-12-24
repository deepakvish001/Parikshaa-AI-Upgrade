import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    codes = data[2:]
    memo = {}

    def shared(group):
        size = 0
        for letters in zip(*[codes[i] for i in group]):
            if len(set(letters)) > 1:
                break
            size += 1
        return size

    def best(left):
        if len(left) < k:
            return 0
        if left not in memo:
            first, rest = left[0], left[1:]
            value = best(rest)
            for others in itertools.combinations(rest, k - 1):
                remaining = tuple(i for i in rest if i not in others)
                value = max(value, shared((first,) + others) + best(remaining))
            memo[left] = value
        return memo[left]

    print(best(tuple(range(n))))


import itertools

main()
