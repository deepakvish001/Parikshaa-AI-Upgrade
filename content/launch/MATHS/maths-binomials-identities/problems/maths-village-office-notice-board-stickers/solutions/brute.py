import sys


def main():
    import itertools
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n, m, g = [int(x) for x in data[1 + 3 * i:4 + 3 * i]]
        cells = [(r, c) for r in range(n) for c in range(n)]
        seen = set()
        for chosen in itertools.combinations(cells, m):
            images = []
            shape = list(chosen)
            for side in range(1 + g):
                for turn in range(4):
                    images.append(tuple(sorted(shape)))
                    shape = [(c, n - 1 - r) for r, c in shape]
                shape = [(r, n - 1 - c) for r, c in shape]
            seen.add(min(images))
        print(len(seen) % 1000000007)


main()
