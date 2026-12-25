import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    s = data[1:]
    different = sorted(set(s))
    if len(different) < 2:
        print(-1, 0)
    else:
        print(different[-2], s.count(different[-2]))


main()
