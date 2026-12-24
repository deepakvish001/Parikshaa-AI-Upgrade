import sys


def biggest_square(cloth):
    m = len(cloth[0])
    side = [0] * (m + 1)
    best = 0
    for row in cloth:
        corner = 0
        for c in range(1, m + 1):
            above = side[c]
            if row[c - 1] == ".":
                side[c] = 1 + min(above, side[c - 1], corner)  # viz: grow
                best = max(best, side[c])
            else:
                side[c] = 0
            corner = above
    return best * best


def main():
    data = sys.stdin.read().split()
    print(biggest_square(data[2:]))


main()
