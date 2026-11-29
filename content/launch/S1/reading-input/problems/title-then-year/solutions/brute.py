# The literal way: move a reading finger over the input one character at a time.
import sys

text = sys.stdin.read()
i = 0
title = ""
while text[i] != "\n":      # everything before the first newline is the title
    title = title + text[i]
    i = i + 1
i = i + 1                   # step over the newline
digits = ""
while i < len(text) and text[i].isdigit():
    digits = digits + text[i]
    i = i + 1
print(title + " (" + digits + ")")
