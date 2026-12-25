import sys


def main():
    data = sys.stdin.read().split()
    rolls = sorted(set(map(int, data[1:1 + int(data[0])])))
    print(len(rolls))
    print(*rolls)


main()
