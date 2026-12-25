import sys


def min_slabs(n):
    used = 0
    while n > 0:
        side = int(n**0.5)
        n -= side * side
        used += 1
    return used


def main():
    print(min_slabs(int(sys.stdin.read())))


main()
