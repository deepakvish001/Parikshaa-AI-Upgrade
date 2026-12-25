import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    rows = data[1:]

    def gauge(a, b):
        return rows[max(a, b) - 2][min(a, b) - 1]

    for order in permutations(range(1, n + 1)):
        word = "".join(gauge(order[i], order[i + 1]) for i in range(n - 1))
        if "MB" not in word:
            print(*order)
            return


main()
