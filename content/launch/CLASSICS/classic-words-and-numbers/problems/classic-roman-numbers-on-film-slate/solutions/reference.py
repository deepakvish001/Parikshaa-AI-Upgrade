import sys


def convert(token):
    # A number becomes a numeral and a numeral becomes a number, returned as a string.
    if token[0].isdigit():
        left = int(token)
        table = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"), (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]
        out = ""
        for value, letters in table:
            while left >= value:
                out += letters  # viz: write
                left -= value
        return out
    worth = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    total = 0
    for i, letter in enumerate(token):
        if i + 1 < len(token) and worth[letter] < worth[token[i + 1]]:
            total -= worth[letter]  # viz: minus
        else:
            total += worth[letter]  # viz: plus
    return str(total)


def main():
    data = sys.stdin.read().split()
    print("\n".join(convert(t) for t in data[1:1 + int(data[0])]))


main()
