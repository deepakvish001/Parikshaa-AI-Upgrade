import sys
import itertools


def main():
    data = sys.stdin.read().split()
    a = [int(x) for x in data[1:]]
    found = set()
    for size in range(2, len(a) + 1):
        for group in itertools.combinations(a, size):
            if list(group) == sorted(group):
                found.add(group)
    if not found:
        print("none")
    for group in sorted(found):
        print(*group)


main()
