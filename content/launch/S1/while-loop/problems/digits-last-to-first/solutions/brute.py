# Works on the text of the number, not on the number: writes the characters of the
# input word from the end to the start, with a space between them.
import sys

word = sys.stdin.read().split()[0]
print(" ".join(reversed(word)))
