import sys


def valid_set(mask, n):
    i = 0
    while i < n:
        if not mask >> i & 1:
            i += 1
            continue
        length = 0
        while i < n and mask >> i & 1:
            length += 1
            i += 1
        if length > 2:
            return False
        for k in range(length):
            if i + k < n and mask >> (i + k) & 1:
                return False
    return True


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pay = [int(x) for x in data[1:]]
    best = 0
    for mask in range(1 << n):
        if valid_set(mask, n):
            best = max(best, sum(pay[i] for i in range(n) if mask >> i & 1))
    print(best)


main()
