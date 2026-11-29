import sys

# Brute force: split into words, make a new word from the capital first letter and the rest, join back.
words = sys.stdin.readline().split()
print(" ".join(w[0].upper() + w[1:] for w in words))
