# Writes the 5 pieces one by one: mark, space, mark, space, mark, then the newline.
import sys

lines = sys.stdin.read().split("\n")
pieces = [lines[0].strip(), " ", lines[1].strip(), " ", lines[2].strip(), "\n"]
for piece in pieces:
    sys.stdout.write(piece)
