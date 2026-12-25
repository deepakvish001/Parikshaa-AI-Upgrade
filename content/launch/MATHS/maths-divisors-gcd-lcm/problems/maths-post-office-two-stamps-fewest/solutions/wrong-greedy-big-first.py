import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        a, b, c = data[1 + 3 * i: 4 + 3 * i]
        big, small = max(a, b), min(a, b)
        rest = c % big
        print(c // big + rest // small if rest % small == 0 else -1)


main()
