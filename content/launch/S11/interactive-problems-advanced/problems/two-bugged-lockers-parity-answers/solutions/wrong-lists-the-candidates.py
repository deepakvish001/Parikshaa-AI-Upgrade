import sys


P = [0, 0]
STATE = [0, 0]


def count_upto(x, bit):
    if bit < 0:
        return x
    block = 1 << bit
    return x // (2 * block) * block + max(0, x % (2 * block) - block + 1)


def ask(l, r, bit):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    odd = 0
    for x in P:
        if l <= x <= r and (bit < 0 or x >> bit & 1):
            odd ^= 1
    return odd


def find_pair(n):
    differ = 0
    for bit in range(n.bit_length()):
        if ask(1, n, bit):  # viz: bit
            differ |= 1 << bit
    low_bit = (differ & -differ).bit_length() - 1
    cand = [x for x in range(1, n + 1) if x >> low_bit & 1]
    lo, hi = 1, n
    while lo < hi:
        mid = (lo + hi) // 2
        if ask(1, mid, low_bit):  # viz: cut
            hi = mid
        else:
            lo = mid + 1
    other = lo ^ differ
    return min(lo, other), max(lo, other)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        n = int(data[1 + 3 * i])
        P[0], P[1] = int(data[2 + 3 * i]), int(data[3 + 3 * i])
        STATE[0], STATE[1] = 0, 2 * n.bit_length()
        print(*find_pair(n))


main()
