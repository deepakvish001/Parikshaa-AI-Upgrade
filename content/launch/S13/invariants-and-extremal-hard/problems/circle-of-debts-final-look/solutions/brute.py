import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    moves = 0
    while min(a) < 0:
        i = a.index(min(a))
        v = a[i]
        a[i] = -v
        a[(i + 1) % n] += v
        a[(i - 1) % n] += v
        moves += 1
    print(moves)
    print(*a)


main()
