# Rewrite from scratch: forget the starter, keep the 3 words as text, and build the card as one block.
import sys

words = sys.stdin.readline().split(" ")
labels = ["Passenger: ", "Train: ", "Coach: "]
card = ""
for i in range(3):
    card += labels[i] + words[i].strip() + "\n"
sys.stdout.write(card)
