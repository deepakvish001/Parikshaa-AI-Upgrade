import sys

# Brute force: for each letter from a to z, count it over the whole word.
word = sys.stdin.readline().strip()
for letter in "abcdefghijklmnopqrstuvwxyz":
    c = word.count(letter)
    if c > 0:
        print(letter, c)
