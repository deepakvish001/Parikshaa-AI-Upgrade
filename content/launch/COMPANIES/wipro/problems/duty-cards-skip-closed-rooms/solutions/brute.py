import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    cards = data[2:2 + n]
    closed = data[2 + n:]
    rooms = [i for i in range(n) if closed[i] == 0]
    for _ in range(k):
        if not rooms:
            break
        last = cards[rooms[-1]]
        for i in range(len(rooms) - 1, 0, -1):
            cards[rooms[i]] = cards[rooms[i - 1]]
        cards[rooms[0]] = last
    print(*cards)


main()
