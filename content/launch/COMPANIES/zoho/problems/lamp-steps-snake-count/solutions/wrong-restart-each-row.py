import sys


def lamp_stairs(n, m):
    # Return a list of n strings, the picture from top to bottom.
    lines = []
    used = 0
    for i in range(1, n + 1):
        cards = []
        used = 0
        for _ in range(i):
            cards.append(str(used % m + 1))
            used += 1
        if i % 2 == 0:
            cards.reverse()
        side = "." * (n - i)
        lines.append(side + ".".join(cards) + side)  # viz: row
    return lines


def main():
    n, m = map(int, sys.stdin.read().split())
    print("\n".join(lamp_stairs(n, m)))


main()
