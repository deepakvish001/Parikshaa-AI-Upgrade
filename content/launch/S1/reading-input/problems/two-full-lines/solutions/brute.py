# The literal way: read one character at a time and collect it until the newline.
import sys

first = ""
ch = sys.stdin.read(1)
while ch != "\n" and ch != "":
    first = first + ch
    ch = sys.stdin.read(1)
second = ""
ch = sys.stdin.read(1)
while ch != "\n" and ch != "":
    second = second + ch
    ch = sys.stdin.read(1)
print(second)
print(first)
