import sys


def main():
    data = sys.stdin.read().split()
    a, b = 0, 0
    for x in data[1:]:
        a, b = b, max(b, a + int(x))
    print(b)


main()
