import sys
from itertools import combinations


def main():
    a, b = map(int, sys.stdin.read().split())
    pages = 0
    for r in range(1, a + 1):
        for s in range(1, b + 1):
            for places in combinations(range(r + s), r):
                ring = ["b"] * (r + s)
                for at in places:
                    ring[at] = "a"
                word = "".join(ring)
                if word[0] == "a" and all(word <= word[t:] + word[:t] for t in range(1, r + s)):
                    pages += 1
    print(pages % 1000000007)


main()
