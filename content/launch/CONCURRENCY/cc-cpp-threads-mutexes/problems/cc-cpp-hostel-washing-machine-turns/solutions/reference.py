import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        m, k = data[at], data[at + 1]
        at += 2
        washed = sum(data[at:at + k])
        at += k
        print(f"washed {washed} peak {min(m, k)} shared no")


main()
