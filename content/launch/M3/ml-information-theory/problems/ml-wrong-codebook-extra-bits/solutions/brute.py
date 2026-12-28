import sys
import math


def old_book_cost(new_counts, old_counts):
    n_new = sum(new_counts)
    n_old = sum(old_counts)
    paid = 0.0
    needed = 0.0
    for a, b in zip(new_counts, old_counts):
        if a == 0:
            continue
        if b == 0:
            return math.inf, math.inf
        paid += a * (math.log2(n_old) - math.log2(b))
        needed += a * (math.log2(n_new) - math.log2(a))
    return paid / n_new, (paid - needed) / n_new


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        new = [int(x) for x in data[at + 1:at + 1 + k]]
        old = [int(x) for x in data[at + 1 + k:at + 1 + 2 * k]]
        at += 1 + 2 * k
        print("%.6f %.6f" % old_book_cost(new, old))


main()
