import sys
from collections import Counter
from itertools import combinations_with_replacement


def main():
    data = sys.stdin.read().split()
    target, sheets = data[0], data[2:]
    need = Counter(target)
    for k in range(1, len(target) + 1):
        for group in combinations_with_replacement(sheets, k):
            have = Counter("".join(group))
            if all(have[c] >= need[c] for c in need):
                print(k)
                return
    print(-1)


main()
