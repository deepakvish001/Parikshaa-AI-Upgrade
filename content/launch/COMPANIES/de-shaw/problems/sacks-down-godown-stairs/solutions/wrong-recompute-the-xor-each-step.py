import sys


def winning_moves(n, k, a):
    # a[i] is the number of sacks on step i. Return (count, step, sacks), or (0,) if there is none.
    total = 0
    for i in range(n):
        if (i // k) % 2 == 1:
            total ^= a[i]  # viz: mix
    count, first = 0, None
    for i in range(k, n):
        total = 0
        for j in range(n):
            if (j // k) % 2 == 1:
                total ^= a[j]
        if (i // k) % 2 == 1:
            c = a[i] - (a[i] ^ total)
        else:
            c = (a[i - k] ^ total) - a[i - k]
        if 0 < c <= a[i]:
            count += 1  # viz: good
            if first is None:
                first = (i, c)
    if count == 0:
        return (0,)
    return (count, first[0], first[1])


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(*winning_moves(n, k, a))


main()
