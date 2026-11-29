# A different way: write n as text, read the characters from the end to the start,
# and turn the result back into a number (int() drops the zeros at the front).
import sys

data = sys.stdin.read().split()
text = data[0]
back = ""
i = len(text) - 1
while i >= 0:
    back = back + text[i]
    i = i - 1
print(int(back))
