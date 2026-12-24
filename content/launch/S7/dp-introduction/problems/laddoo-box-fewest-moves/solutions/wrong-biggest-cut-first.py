import sys


def main():
    x, moves = int(sys.stdin.read()), 0
    while x > 1:
        if x % 3 == 0:
            x //= 3
        elif x % 2 == 0:
            x //= 2
        else:
            x -= 1
        moves += 1
    print(moves)


main()
