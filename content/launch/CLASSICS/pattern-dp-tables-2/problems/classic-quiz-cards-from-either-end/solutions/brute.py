import sys


def play(cards, mult, left, right, turn):
    if turn == len(mult):
        return 0
    a = mult[turn] * cards[left] + play(cards, mult, left + 1, right, turn + 1)
    b = mult[turn] * cards[right] + play(cards, mult, left, right - 1, turn + 1)
    return max(a, b)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    cards = data[2:2 + n]
    mult = data[2 + n:]
    sys.setrecursionlimit(5000)
    print(play(cards, mult, 0, n - 1, 0))


main()
