import itertools
import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    size = 1 << n
    fought = [0] * (size + 1)
    orders = 0
    for order in itertools.permutations(range(1, size + 1)):
        orders += 1
        alive = list(order)
        while len(alive) > 1:
            for rank in alive:
                fought[rank] += 1
            alive = [min(alive[i], alive[i + 1]) for i in range(0, len(alive), 2)]
    mod = 998244353
    over = pow(orders, mod - 2, mod)
    for i in range(q):
        l, r = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        print(sum(fought[l : r + 1]) % mod * over % mod)


main()
