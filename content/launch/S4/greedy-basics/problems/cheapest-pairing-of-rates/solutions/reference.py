import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    b = [int(x) for x in data[1 + n:1 + 2 * n]]
    # The cheapest driver gets the longest route: one list up, the other down.
    a.sort()
    b.sort(reverse=True)  # viz: sorted
    total = 0  # Python ints never overflow; in C++ and Java this is 64-bit
    for i in range(n):
        cost = a[i] * b[i]
        total += cost  # viz: pair
    sys.stdout.write(f"{total}\n")


main()
