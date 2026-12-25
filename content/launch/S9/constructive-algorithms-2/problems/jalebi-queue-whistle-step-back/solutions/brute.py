import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = tuple(int(x) for x in data[1:])
    goal = tuple(range(1, n + 1))
    paths = {start: []}
    frontier = [start]
    while goal not in paths:
        later = []
        for q in frontier:
            for mask in range(1, 1 << n):
                stay = [v for v in q if not mask >> (v - 1) & 1]
                go = [v for v in q if mask >> (v - 1) & 1]
                new = tuple(stay + go)
                if new not in paths:
                    paths[new] = paths[q] + [mask]
                    later.append(new)
        frontier = later
    print(len(paths[goal]))
    for mask in paths[goal]:
        print("".join("1" if mask >> i & 1 else "0" for i in range(n)))


main()
