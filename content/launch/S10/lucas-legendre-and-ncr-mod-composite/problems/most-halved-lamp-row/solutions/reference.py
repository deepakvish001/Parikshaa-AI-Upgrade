import sys


def deepest_split(n, p):
    top, places = 1, 0
    while top * p <= n:
        top *= p  # viz: place
        places += 1
    stuck, rest = 0, n
    while stuck < places and rest % p == p - 1:
        rest //= p
        stuck += 1
    depth = places - stuck
    return depth, (n % top + 1 if depth else 0)


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*deepest_split(int(data[1 + 2 * i]), int(data[2 + 2 * i])))


main()
