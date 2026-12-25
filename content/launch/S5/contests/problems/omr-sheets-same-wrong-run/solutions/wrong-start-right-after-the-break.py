import sys


def longest_run(q, key, a, b):
    # key, a and b are strings of length q. Return (matches, first, last).
    best = (0, 0, 0)
    count = 0
    first = 0
    for i in range(q):
        if a[i] == "-" or b[i] == "-":
            continue
        if a[i] == b[i] and a[i] != key[i]:
            count += 1
            if count > best[0]:
                best = (count, first + 1, i + 1)
        else:
            count = 0
            first = i + 1
    return best


def main():
    q, key, a, b = sys.stdin.read().split()
    print(*longest_run(int(q), key, a, b))


main()
