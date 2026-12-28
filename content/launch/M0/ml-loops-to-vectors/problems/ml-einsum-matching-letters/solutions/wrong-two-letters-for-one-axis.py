import sys
import numpy as np


def fair_bills(price, sold, packs, stall_price, stall_sold):
    total = np.einsum("i,j->", price, sold)
    pack_table = np.einsum("i,j->ij", price, packs)
    stall_money = np.einsum("ij,ij->i", stall_price, stall_sold)
    return total, pack_table, stall_money


def main():
    data = sys.stdin.read().split()
    at = 1

    def take(*shape):
        nonlocal at
        size = int(np.prod(shape))
        part = np.array(data[at:at + size], dtype=np.float64).reshape(shape)
        at += size
        return part

    for _ in range(int(data[0])):
        n, k, r, c = [int(v) for v in take(4)]
        total, pack_table, stall_money = fair_bills(take(n), take(n), take(k), take(r, c), take(r, c))
        print("%.1f" % total)
        for row in pack_table:
            print(" ".join("%.1f" % v for v in row))
        print(" ".join("%.1f" % v for v in stall_money))


main()
