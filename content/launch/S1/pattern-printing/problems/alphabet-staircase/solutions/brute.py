# Keeps the whole alphabet written out. For every row it walks over all 26 letters
# and prints a letter only when its place in the alphabet is at most i.
import sys

ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    line = ""
    place = 0
    for letter in ALPHABET:
        place += 1
        if place <= i:
            line += letter
    print(line)
