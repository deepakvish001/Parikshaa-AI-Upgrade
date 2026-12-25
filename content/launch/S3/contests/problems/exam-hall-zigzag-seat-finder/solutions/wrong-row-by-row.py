import sys


def find_seat(a, b, k):
    full, rest = 0, k - 1
    while rest >= a + b:
        rest -= a + b
        full += 1
    if rest < a:
        row, seat = 2 * full + 1, rest + 1  # viz: seat
    else:
        row, seat = 2 * full + 2, b - (rest - a)  # viz: back
    return row, seat


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        row, seat = find_seat(int(data[3 * i + 1]), int(data[3 * i + 2]), int(data[3 * i + 3]))
        out.append(f"{row} {seat}")
    print("\n".join(out))


main()
