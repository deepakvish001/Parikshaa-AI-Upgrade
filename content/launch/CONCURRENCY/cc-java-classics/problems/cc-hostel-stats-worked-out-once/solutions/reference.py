import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    known = set()
    for _ in range(data[0]):
        m = data[at]
        keys = data[at + 1:at + 1 + m]
        at += 1 + m
        new = set(keys) - known
        known |= new
        print(" ".join(str(3 * k + 1) for k in keys) + f" | {len(new)}")


main()
