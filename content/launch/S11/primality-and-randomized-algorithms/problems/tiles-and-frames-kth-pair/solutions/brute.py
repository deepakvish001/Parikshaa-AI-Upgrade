import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    tiles, frames = data[2:2 + n], data[2 + n:]
    for j in range(n):
        smaller, fit = 0, -1
        for i in range(n):
            if tiles[i] < frames[j]:
                smaller += 1
            elif tiles[i] == frames[j]:
                fit = i
        if smaller == k - 1:
            print(fit + 1, j + 1)


main()
