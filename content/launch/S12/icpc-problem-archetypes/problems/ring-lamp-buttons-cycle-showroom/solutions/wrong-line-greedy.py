import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    lamp = [int(c) for c in data[2]]
    change = [0] * (n + 1)
    flips = presses = 0
    for i in range(n):
        flips ^= change[i]
        if lamp[i] ^ flips:
            if i + k > n:
                print(-1)
                return
            presses += 1
            flips ^= 1
            change[i + k] ^= 1
    print(presses)


main()
