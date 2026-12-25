import sys


def main():
    data = sys.stdin.read().split()
    s = [int(x) for x in data[1:]]
    total = 0
    for order in itertools.permutations(range(len(s))):
        board = 0
        for i in order:
            if s[i] > board:
                board = s[i]
                total += 1
    print(total % 1000000007)


import itertools

main()
