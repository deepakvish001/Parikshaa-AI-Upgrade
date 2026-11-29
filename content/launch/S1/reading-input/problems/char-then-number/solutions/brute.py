# The literal way: take the line as text; the letter is the first character,
# and the roll number is every digit after the space, joined one by one.
import sys

line = sys.stdin.readline()
section = line[0]
roll = ""
for ch in line[2:]:
    if ch.isdigit():
        roll = roll + ch
print("Section " + section + ", roll " + roll)
