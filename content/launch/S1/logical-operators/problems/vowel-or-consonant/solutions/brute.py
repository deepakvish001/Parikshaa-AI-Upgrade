# Looks the letter up in a string of the 5 vowels.
import sys

c = sys.stdin.read().split()[0]
vowels = "aeiou"
if vowels.find(c) != -1:
    print("VOWEL")
else:
    print("CONSONANT")
