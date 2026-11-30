import sys


def is_vowel(c):
    # Turn a capital letter into its small letter first, then compare with the five vowels.
    if "A" <= c <= "Z":
        c = chr(ord(c) - ord("A") + ord("a"))
    return c == "a" or c == "e" or c == "i" or c == "o" or c == "u"


def is_letter(c):
    return "a" <= c <= "z" or "A" <= c <= "Z"


def count_vowels(s):
    vowels = 0
    for c in s:
        if is_vowel(c):
            vowels += 1  # viz: vowel
    return vowels


def count_consonants(s):
    consonants = 0
    for c in s:
        if is_letter(c) and not is_vowel(c):
            consonants += 1  # viz: consonant
    return consonants


def main():
    s = sys.stdin.readline().rstrip("\r\n")
    sys.stdout.write(f"{count_vowels(s)} {count_consonants(s)}\n")


main()
