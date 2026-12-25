import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    colour = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        l1, r1, l2, r2 = data[at:at + 4]
        at += 4
        first = set(colour[l1 - 1:r1])
        second = set(colour[l2 - 1:r2])
        print(len(first) if first == second else -1)


main()
