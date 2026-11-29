# The literal way: cut the whole input at every newline by hand, then pick lines 1, 2 and 3.
import sys

text = sys.stdin.read()
lines = []
current = ""
for ch in text:
    if ch == "\n":
        lines.append(current)
        current = ""
    elif ch != "\r":
        current = current + ch
r = lines[0]
name = lines[1]
n = lines[2]
print("Room " + r + ": " + name + " for " + n + " nights")
