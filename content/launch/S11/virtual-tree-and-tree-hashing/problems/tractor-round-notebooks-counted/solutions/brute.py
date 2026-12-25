import sys
from itertools import permutations, product


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    kids = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        kids[int(data[i - 1])].append(i)
    written = [None] * (n + 1)
    for v in range(n, 0, -1):
        options = [["D" + s + "U" for s in written[c]] for c in kids[v]]
        out = set()
        for order in set(permutations(range(len(options)))):
            for choice in product(*(options[i] for i in order)):
                out.add("".join(choice))
        written[v] = out
    print(len(written[1]) % 1000000007)


main()
