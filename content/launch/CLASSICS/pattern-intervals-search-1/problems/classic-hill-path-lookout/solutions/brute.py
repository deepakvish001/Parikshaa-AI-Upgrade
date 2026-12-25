import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:n + 1]]
    for i in range(n):
        left = i == 0 or h[i - 1] < h[i]
        right = i == n - 1 or h[i + 1] < h[i]
        if left and right:
            print(i + 1)
            return


main()
