# Keeps the 7 letters and their values side by side, finds the letter's place in the
# list, and prints the value at the same place. A character that is not in the list is INVALID.
import sys

data = sys.stdin.read().split()
c = data[0]
letters = ["I", "V", "X", "L", "C", "D", "M"]
values = [1, 5, 10, 50, 100, 500, 1000]
if c in letters:
    print(values[letters.index(c)])
else:
    print("INVALID")
