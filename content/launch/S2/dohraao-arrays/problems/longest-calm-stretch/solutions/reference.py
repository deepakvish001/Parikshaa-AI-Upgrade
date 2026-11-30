import sys


def longest_calm(a, d):
    # cur = length of the calm stretch that ends at box i; best is checked at every step,
    # so the last stretch needs no extra check after the loop.
    best = 1
    cur = 1
    for i in range(1, len(a)):
        gap = abs(a[i] - a[i - 1])
        if gap <= d:
            cur += 1
        else:
            cur = 1
        best = max(best, cur)  # viz: step
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(longest_calm(a, d))


main()
