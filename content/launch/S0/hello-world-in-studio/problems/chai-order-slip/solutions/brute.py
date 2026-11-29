# Builds the slip as a list of 3 lines, each one character at a time, then prints the lines one by one.
import sys

data = sys.stdin.read().split()
name, cups = data[0], int(data[1])
lines = []
first = []
for ch in "Order for: ":
    first.append(ch)
for ch in name:
    first.append(ch)
lines.append("".join(first))
second = []
for ch in "Cups: ":
    second.append(ch)
for ch in str(cups):
    second.append(ch)
lines.append("".join(second))
lines.append("Thank you!")
for line in lines:
    sys.stdout.write(line + "\n")
