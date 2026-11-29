import sys

# Brute force: take the words, reverse the list, and join them with single spaces.
words = sys.stdin.readline().split()
words.reverse()
print(" ".join(words))
