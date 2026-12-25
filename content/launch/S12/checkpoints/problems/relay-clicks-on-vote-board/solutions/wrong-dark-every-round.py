import sys


def board_clicks(a, b):
    # Return the number of bar changes while the board counts from a up to b.
    step = [4, 5, 2, 3, 3, 1, 5, 4, 1, 2]

    def upto(m):
        total, place = 0, 1
        while place <= m:
            rounds, left = divmod(m // place, 10)
            total += rounds * sum(step) + sum(step[:left])  # viz: place
            if place > 1:
                total -= (step[0] - 2) * (rounds + (1 if left else 0))
            place *= 10
        return total

    return upto(b) - upto(a)


def main():
    a, b = map(int, sys.stdin.read().split())
    print(board_clicks(a, b))


main()
