# The literal way: cut the input into lines and words by hand, and never turn anything into a number.
import sys

text = sys.stdin.read().replace("\r", "")
lines = []
current = ""
for ch in text:
    if ch == "\n":
        lines.append(current)
        current = ""
    else:
        current = current + ch
first = lines[0]
space = first.index(" ")
f_text = first[:space]          # the digits before the space
c_text = first[space + 1:]      # the digits after the space
print("Card " + c_text)
print("Head: " + lines[1] + ", " + lines[2])
print("Members: " + f_text)
