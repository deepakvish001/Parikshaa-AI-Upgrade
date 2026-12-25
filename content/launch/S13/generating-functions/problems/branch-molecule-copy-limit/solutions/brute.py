import sys


def main():
    n, c, k = map(int, sys.stdin.read().split())
    size_of = []  # the number of atoms of each molecule found so far
    found = 0
    for size in range(1, n + 1):
        # all sets of earlier molecules with size - 1 atoms in total
        sets = []
        chosen = []

        def pick(at, left):
            if left == 0:
                sets.append(tuple(chosen))
                return
            for i in range(at, len(size_of)):
                if size_of[i] > left:
                    break
                room = min(k, left // size_of[i])
                for copies in range(1, room + 1):
                    chosen.append((i, copies))
                    pick(i + 1, left - copies * size_of[i])
                    chosen.pop()

        pick(0, size - 1)
        found = c * len(sets)
        if size < n:
            size_of += [size] * found
    print(found % 998244353)


main()
