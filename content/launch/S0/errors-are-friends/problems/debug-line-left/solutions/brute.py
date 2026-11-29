# Rewrite from scratch: forget the starter, split the input line by hand and print the record line.
import sys

text = sys.stdin.readline().strip()
first = ""
second = ""
seen_space = False
for ch in text:
    if ch == " ":
        seen_space = True
    elif seen_space:
        second += ch
    else:
        first += ch
sys.stdout.write("Plot: " + first + " by " + second + "\n")
