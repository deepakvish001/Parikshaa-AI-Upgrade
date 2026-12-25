import sys


def count_prizes(m, c, w, p):
    games = m // c  # viz: play
    tickets = games * w
    return tickets // p, tickets % p  # viz: trade


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for i in range(data[0]):
        m, c, w, p = data[1 + 4 * i: 5 + 4 * i]
        toys, left = count_prizes(m, c, w, p)
        print(toys, left)


main()
