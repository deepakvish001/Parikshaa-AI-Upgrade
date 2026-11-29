import sys


def missing_letters(s):
    # Return the letters a to z that never show up in s, in alphabet order, or "NONE".
    # TODO: your code here
    return "NONE"


def main():
    data = sys.stdin.buffer.read().split()
    s = data[0].decode()
    sys.stdout.write(missing_letters(s) + "\n")


main()
