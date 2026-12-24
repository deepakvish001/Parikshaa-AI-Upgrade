import sys


def fewest_to_move(a):
    keep = []
    for i, x in enumerate(a):
        longest = 1
        for j in range(i):
            if a[j] <= x and keep[j] + 1 > longest:
                longest = keep[j] + 1
        keep.append(longest)  # viz: person
    return len(a) - max(keep)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fewest_to_move(data[1:]))


main()
