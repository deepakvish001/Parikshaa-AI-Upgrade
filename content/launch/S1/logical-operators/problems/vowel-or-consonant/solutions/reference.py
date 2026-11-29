import sys


def main():
    data = sys.stdin.read().split()
    c = data[0]                                                       # viz: read
    if c == "a" or c == "e" or c == "i" or c == "o" or c == "u":      # viz: check
        word = "VOWEL"                                                # viz: vowel
    else:
        word = "CONSONANT"
    print(word)                                                       # viz: print


main()
