import sys


def meet_round(n, a, b):
    # Return (round, byes) for teams a and b among n teams.
    x, y, size = a - 1, b - 1, n
    number, byes = 1, 0
    while x // 2 != y // 2:
        if size % 2 == 1 and (x == size - 1 or y == size - 1):
            byes += 1
        x, y, size = x // 2, y // 2, (size + 1) // 2  # viz: round
        number += 1
    while size > 1:
        if size % 2 == 1 and (x == size - 1 or y == size - 1):
            byes += 1
        x, y, size = x // 2, y // 2, (size + 1) // 2
    return number, byes


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*meet_round(*(int(x) for x in data[1 + 3 * i:4 + 3 * i])))


main()
