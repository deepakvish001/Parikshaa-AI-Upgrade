import sys


def smallest_shelf(s, pairs):
    # pairs holds (a, b), places counted from 1. Return the smallest word.
    n = len(s)
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for a, b in pairs:
        old, new = parent[a - 1], parent[b - 1]
        if old != new:
            for i in range(n):
                if parent[i] == old:
                    parent[i] = new
    groups = [[] for _ in range(n)]
    for i in range(n):
        groups[find(i)].append(i)
    word = list(s)
    for places in groups:
        for i, letter in zip(places, sorted(s[i] for i in places)):
            word[i] = letter  # viz: put
    return "".join(word)


def main():
    data = sys.stdin.read().split()
    s, m = data[0], int(data[1])
    pairs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    print(smallest_shelf(s, pairs))


main()
