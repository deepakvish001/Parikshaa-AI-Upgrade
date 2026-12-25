import sys


def card_rows(k, fixed):
    # Return the two rows as strings.
    turn = {"R": "B", "B": "R"}
    first = second = fixed[0]
    for i in range(1, k + 1):
        other = "".join(turn[c] for c in second)  # viz: turned
        if fixed[i - 1] == fixed[i]:
            first, second = first + second, first + other  # viz: keep
        else:
            first, second = first + other, first + second  # viz: swap
    return first, second


def main():
    k, fixed = sys.stdin.read().split()
    first, second = card_rows(int(k), fixed)
    print(first)
    print(second)


main()
