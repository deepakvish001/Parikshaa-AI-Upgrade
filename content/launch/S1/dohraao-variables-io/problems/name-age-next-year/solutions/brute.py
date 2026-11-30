# Reads the whole input as text and walks it one character at a time: everything before the first
# newline is the name, and the digits after it are the age, built up digit by digit.
import sys

text = sys.stdin.read()
i = 0
name = ""
while text[i] != "\n":
    if text[i] != "\r":
        name += text[i]
    i += 1
i += 1
age = 0
while i < len(text) and text[i].isdigit():
    age = age * 10 + (ord(text[i]) - ord("0"))
    i += 1
print("%s will be %d next year." % (name, age + 1))
