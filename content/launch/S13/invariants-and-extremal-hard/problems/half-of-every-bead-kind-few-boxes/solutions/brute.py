import sys
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, d = data[:2]
    boxes = [data[2 + i * d:2 + (i + 1) * d] for i in range(n)]
    total = [sum(kind) for kind in zip(*boxes)]
    for size in range((n + d) // 2 + 1):
        for chosen in combinations(range(n), size):
            if all(2 * sum(boxes[i][j] for i in chosen) >= total[j] for j in range(d)):
                print(size)
                print(*[i + 1 for i in chosen])
                return


main()
