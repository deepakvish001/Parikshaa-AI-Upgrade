import sys


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    board = data[2:]
    total = 0
    for left in range(w):
        for right in range(left, w):
            run = 0
            for row in board:
                part = row[left : right + 1]
                if part == part[::-1]:
                    run += 1
                    total += run
                else:
                    run = 0
    print(total)


main()
