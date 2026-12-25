import sys


def rising_triple(count):
    # Return 1 if some i < j < k has count[i] < count[j] < count[k], else 0.
    for i in range(len(count) - 2):
        if count[i] < count[i + 1] < count[i + 2]:
            return 1
    return 0


def main():
    data = sys.stdin.read().split()
    count = [int(x) for x in data[1:]]
    print("YES" if rising_triple(count) else "NO")


main()
