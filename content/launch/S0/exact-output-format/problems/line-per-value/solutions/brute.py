# Builds the whole board as one text, character by character, then writes it once.
import sys

words = sys.stdin.read().split()
board = ""
for w in words:              # the list part: each word and a newline
    for ch in w:
        board = board + ch
    board = board + "\n"
board = board + words[0] + " " + words[1] + " " + words[2] + "\n"
sys.stdout.write(board)
