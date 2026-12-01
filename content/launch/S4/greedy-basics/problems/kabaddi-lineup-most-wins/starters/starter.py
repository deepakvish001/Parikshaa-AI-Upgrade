import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    r = [int(x) for x in data[1:1 + n]]           # our raiders
    d = [int(x) for x in data[1 + n:1 + 2 * n]]   # their defenders
    wins = 0
    # TODO: the most matches our raiders can win
    print(wins)


main()
