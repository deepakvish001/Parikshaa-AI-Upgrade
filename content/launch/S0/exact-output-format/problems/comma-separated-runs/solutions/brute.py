# Writes the 7 pieces one by one: score, separator, score, separator, score, separator, score.
import sys

scores = sys.stdin.read().split()
pieces = [scores[0], ", ", scores[1], ", ", scores[2], ", ", scores[3]]
out = ""
for piece in pieces:
    out = out + piece
sys.stdout.write(out + "\n")
