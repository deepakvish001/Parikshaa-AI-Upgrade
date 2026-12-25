import sys


def dry_minutes(v, r, c, T):
    # A bag holds v ml, gives r ml a minute, the nurse looks every c minutes. Return the dry minutes in the first T.
    lasts = (v + r - 1) // r  # viz: lasts
    round_length = (lasts + c - 1) // c * c  # viz: round
    whole, rest = divmod(T, round_length)
    return whole * (round_length - lasts) + max(0, rest - lasts)  # viz: total


def main():
    data = sys.stdin.read().split()
    out = []
    for i in range(int(data[0])):
        v, r, c, T = map(int, data[1 + 4 * i:5 + 4 * i])
        out.append(dry_minutes(v, r, c, T))
    print("\n".join(map(str, out)))


main()
