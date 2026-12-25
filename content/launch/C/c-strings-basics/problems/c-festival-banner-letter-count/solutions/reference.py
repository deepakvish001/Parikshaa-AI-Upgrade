import sys
import string


def main():
    words = sys.stdin.read().split()
    for word in words[1:1 + int(words[0])]:
        up = sum(word.count(ch) for ch in string.ascii_uppercase)
        low = sum(word.count(ch) for ch in string.ascii_lowercase)
        dig = sum(word.count(ch) for ch in string.digits)
        print(up, low, dig, len(word) - up - low - dig)


main()
