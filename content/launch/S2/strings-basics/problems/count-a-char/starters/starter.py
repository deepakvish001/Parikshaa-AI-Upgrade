import sys


def count_char(text, c):
    # Return how many times the character c appears in text (case-sensitive).
    # TODO: your code here
    return -1


def main():
    lines = sys.stdin.read().split("\n")
    text = lines[0]
    c = lines[1].strip()
    sys.stdout.write(str(count_char(text, c)) + "\n")


main()
