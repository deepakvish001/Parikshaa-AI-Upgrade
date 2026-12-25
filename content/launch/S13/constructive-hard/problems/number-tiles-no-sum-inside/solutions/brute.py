import sys
from itertools import combinations_with_replacement


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    tiles = data[2:]
    sys.setrecursionlimit(10000)

    def safe(chosen):
        have = set(chosen)
        return not any(sum(some) in have for some in combinations_with_replacement(chosen, k))

    def search(at, chosen):
        if len(chosen) * (k + 1) >= n:
            return chosen
        if at == n or (len(chosen) + n - at) * (k + 1) < n:
            return None
        if safe(chosen + [tiles[at]]):
            found = search(at + 1, chosen + [tiles[at]])
            if found:
                return found
        return search(at + 1, chosen)

    found = search(0, [])
    print(len(found))
    print(*found)


main()
