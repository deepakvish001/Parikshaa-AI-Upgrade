import sys

c = sys.stdin.read().split()[0]
if c == "a" and c == "e" and c == "i" and c == "o" and c == "u":   # one letter cannot be 5 letters at once
    print("VOWEL")
else:
    print("CONSONANT")
