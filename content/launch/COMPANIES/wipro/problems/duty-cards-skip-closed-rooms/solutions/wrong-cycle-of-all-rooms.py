import sys


def cards_after(cards, closed, k):
    # Return the cards of all rooms after k Sundays.
    rooms = [i for i in range(len(cards)) if closed[i] == 0]
    result = list(cards)
    m = len(rooms)
    k %= len(cards)
    for i in range(m):
        result[rooms[(i + k) % m]] = cards[rooms[i]]  # viz: move
    return result


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    cards = data[2:2 + n]
    closed = data[2 + n:]
    print(*cards_after(cards, closed, k))


main()
