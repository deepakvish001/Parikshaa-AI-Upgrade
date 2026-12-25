import sys


def beep_ring(n, k):
    # Return the crates 1..n in ring order with exactly k odd-sum pairs, or [].
    if k % 2 or k < 2 or k > 2 * (n // 2):
        return []
    order = []
    for x in range(1, k - 1):
        order.append(x)  # viz: mix
    for x in range(k - 1, n + 1, 2):
        order.append(x)  # viz: odd
    for x in range(k, n + 1, 2):
        order.append(x)  # viz: even
    return order


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        order = beep_ring(data[1 + 2 * i], data[2 + 2 * i])
        print(*(order or [-1]))


main()
