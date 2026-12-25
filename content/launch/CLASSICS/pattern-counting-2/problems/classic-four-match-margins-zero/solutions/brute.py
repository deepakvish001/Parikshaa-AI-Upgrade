import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    a, b, c, d = (data[1 + i * n:1 + (i + 1) * n] for i in range(4))
    print(sum(1 for w in a for x in b for y in c for z in d if w + x + y + z == 0))


main()
