import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    left = {}
    for x in data[1:]:
        left[x] = left.get(x, 0) + 1
    for x in sorted(left):
        while left[x] > 0:
            y = x
            while left.get(y, 0) > 0:
                left[y] -= 1
                y += 1
            if y - x < 3:
                print("NO")
                return
    print("YES")


main()
