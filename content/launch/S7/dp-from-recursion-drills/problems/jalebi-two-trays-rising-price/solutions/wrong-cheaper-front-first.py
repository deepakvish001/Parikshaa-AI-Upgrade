import sys


def best_earning(a, b):
    i = j = total = 0
    while i < len(a) or j < len(b):
        t = i + j + 1
        if j == len(b) or (i < len(a) and a[i] <= b[j]):
            total += t * a[i]
            i += 1
        else:
            total += t * b[j]
            j += 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(best_earning(data[2:2 + n], data[2 + n:]))


main()
