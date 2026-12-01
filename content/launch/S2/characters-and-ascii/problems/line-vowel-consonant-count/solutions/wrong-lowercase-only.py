import sys


# Wrong: checks only the small vowels, so 'A', 'E', 'I', 'O' and 'U' are counted as consonants.
def is_vowel(c):
    return c == "a" or c == "e" or c == "i" or c == "o" or c == "u"


def is_letter(c):
    return "a" <= c <= "z" or "A" <= c <= "Z"


s = sys.stdin.readline().rstrip("\r\n")
vowels = sum(1 for c in s if is_vowel(c))
consonants = sum(1 for c in s if is_letter(c) and not is_vowel(c))
print(vowels, consonants)
