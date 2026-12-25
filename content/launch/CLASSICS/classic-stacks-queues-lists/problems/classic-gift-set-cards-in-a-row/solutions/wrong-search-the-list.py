import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    left = data[2:2 + n]
    while left:
        low = min(left)
        for value in range(low, low + k):
            if value not in left:
                print("NO")
                return
            left.remove(value)
    print("YES")


main()
