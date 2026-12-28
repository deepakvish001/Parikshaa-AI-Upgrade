import sys
import numpy as np


def kiosk_bill(L, d, h, g, f, v, size, p, T):
    names = ["tables", "looks", "wide", "guess"]
    s = d // h * g
    p, T = np.int64(p), np.int64(T)
    last = p + T - 1

    def parts(read, seen):
        return [L * 2 * d * (d + s) * read, L * 2 * d * seen, L * 2 * d * f * read, d * v * T]

    def pyramid(n):
        return n * (n + 1) * (n + 2) // 6

    kept = parts(last, last * (last + 1) // 2)
    again = parts(T * (p + last) // 2, pyramid(last) - pyramid(p - 1))
    memory = 2 * L * s * last * size
    return sum(kept), sum(again), memory, names[kept.index(max(kept))], names[again.index(max(again))]


def main():
    data = [int(w) for w in sys.stdin.read().split()]
    for i in range(data[0]):
        print(*kiosk_bill(*data[1 + 9 * i:10 + 9 * i]))


main()
