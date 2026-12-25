import sys


def convert(token):
    # A number becomes letters and letters become a number, returned as a string.
    if token.isdigit():
        left = int(token)
        out = ""
        while left > 0:
            left -= 1
            out = chr(65 + left % 26) + out  # viz: letter
            left //= 26
        return out
    value = 0
    for ch in token:
        value = value * 26 + ord(ch) - 64  # viz: digit
    return str(value)


def main():
    data = sys.stdin.read().split()
    print("\n".join(convert(t) for t in data[1:1 + int(data[0])]))


main()
