import sys


def replace_char(s, x, y):
    # A Python string cannot change, so copy it into a list of characters,
    # change the list, and join it back into a new string.
    chars = list(s)
    for i in range(len(chars)):
        if chars[i] == x:
            chars[i] = y  # viz: swap
    result = "".join(chars)  # viz: done
    return result


def main():
    data = sys.stdin.read().split()
    s, x, y = data[0], data[1], data[2]
    out = [replace_char(s, x, y)]
    sys.stdout.write("\n".join(out) + "\n")


main()
