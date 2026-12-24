import sys


def copied_letters(keys):
    length = 0
    total = 0
    for key in keys:
        if key == "!":
            length = 0
        elif key != "<":
            length += 1
        else:
            length -= 1
        total += length  # viz: save
    return total


def main():
    keys = sys.stdin.read().strip()
    print(copied_letters(keys))


main()
