import sys


# Lamps woken when one digit moves from d to the next digit: d = 0..9.
WAKE = [4, 5, 2, 3, 3, 1, 5, 4, 1, 2]


def lamps_lit(L, R):
    before = [0]
    for w in WAKE:
        before.append(before[-1] + w)

    def upto(n):
        total = 0
        power = 1
        while power <= n:
            moves = n // power
            total += moves // 10 * before[10] + before[moves % 10]  # viz: place
            power *= 10
        return total

    return (upto(R) - upto(L)) // 2


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(lamps_lit(int(data[2 * i + 1]), int(data[2 * i + 2])))


main()
