import sys


def longest_run(q, key, a, b):
    # key, a and b are strings of length q. Return (matches, first, last).
    best = (0, 0, 0)
    count = 0
    first = 0
    for i in range(q):
        if a[i] == "-" or b[i] == "-" or (a[i] == b[i] == key[i]):
            continue
        if a[i] == b[i] and a[i] != key[i]:
            if count == 0:
                first = i + 1
            count += 1  # viz: match
            if count > best[0]:
                best = (count, first, i + 1)
        else:
            count = 0  # viz: stop
    return best


def main():
    q, key, a, b = sys.stdin.read().split()
    print(*longest_run(int(q), key, a, b))


main()
