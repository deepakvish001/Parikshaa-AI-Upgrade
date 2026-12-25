import sys


def rising_triple(count):
    # Return 1 if some i < j < k has count[i] < count[j] < count[k], else 0.
    low = 10**9
    mid = 10**9
    for i, x in enumerate(count):
        if x > mid:
            return 1
        if x <= low:
            low = x  # viz: low
            mid = 10**9
        else:
            mid = x  # viz: mid
    return 0


def main():
    data = sys.stdin.read().split()
    count = [int(x) for x in data[1:]]
    print("YES" if rising_triple(count) else "NO")


main()
