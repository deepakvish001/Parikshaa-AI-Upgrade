import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    counts = [int(x) for x in data[1:]]
    blocks = [kind for kind, c in enumerate(counts) for _ in range(c)]
    messages = set(permutations(blocks))
    total = 0
    for length in range(1, len(blocks) + 1):
        groups = {}
        for message in messages:
            start = message[:length]
            groups[start] = groups.get(start, 0) + 1
        total += sum(size * size for size in groups.values())
    print(total % 1000000007)


main()
