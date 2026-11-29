import sys


def next_letter(c):
    # Return the letter after c. After 'z' comes 'a'.
    # TODO: your code here
    return c


def shift_word(s):
    # Return a new word where every letter of s is replaced by next_letter of it.
    # TODO: your code here
    return ""


def main():
    s = sys.stdin.readline().strip()
    sys.stdout.write(shift_word(s) + "\n")


main()
