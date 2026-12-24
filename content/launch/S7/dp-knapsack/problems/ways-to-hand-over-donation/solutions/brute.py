import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, x = data[0], data[1]
    notes = data[2:]

    def go(i, left):
        if i == n:
            return 1 if left == 0 else 0
        total = 0
        for k in range(left // notes[i] + 1):
            total += go(i + 1, left - k * notes[i])
        return total

    print(go(0, x) % 1000000007)


main()
