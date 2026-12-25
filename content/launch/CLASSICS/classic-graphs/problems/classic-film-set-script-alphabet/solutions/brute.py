import sys
import itertools


def main():
    words = sys.stdin.read().split()[1:]
    letters = sorted(set("".join(words)))
    for order in itertools.permutations(letters):
        rank = {c: i for i, c in enumerate(order)}
        keys = [[rank[c] for c in word] for word in words]
        if all(a <= b for a, b in zip(keys, keys[1:])):
            print("".join(order))
            return
    print(-1)


main()
