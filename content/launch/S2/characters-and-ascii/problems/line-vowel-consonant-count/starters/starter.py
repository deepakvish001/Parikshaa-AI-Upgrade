import sys


def is_vowel(c):
    # Return True if c is a, e, i, o or u, small or capital.
    # TODO: your code here
    return False


def count_vowels(s):
    # Return how many characters of s are vowels.
    # TODO: your code here
    return 0


def count_consonants(s):
    # Return how many characters of s are letters but not vowels.
    # TODO: your code here
    return 0


def main():
    s = sys.stdin.readline().rstrip("\r\n")
    sys.stdout.write(f"{count_vowels(s)} {count_consonants(s)}\n")


main()
