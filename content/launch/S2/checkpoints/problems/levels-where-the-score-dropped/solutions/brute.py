import sys


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    s = data[1:]
    drops = [a - b for a, b in zip(s, s[1:]) if a - b > 0]
    print(len(drops), max(drops) if drops else 0)


main()
