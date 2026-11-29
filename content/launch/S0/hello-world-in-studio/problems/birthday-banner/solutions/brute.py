# Builds the whole banner as one text, one character at a time, with the line break added by hand.
import sys

data = sys.stdin.read().split()
name, age = data[0], int(data[1])
out = []
for piece in ["Happy Birthday, ", name, "!", "\n", "You are ", str(age), " today.", "\n"]:
    for ch in piece:
        out.append(ch)
sys.stdout.write("".join(out))
