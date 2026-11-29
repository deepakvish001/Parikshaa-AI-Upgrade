# Never turns the text into a number: a whole number is even exactly when its last digit is
# 0, 2, 4, 6 or 8, and the minus sign does not change that. Reads the input line by line.
import sys

lines = sys.stdin.read().split("\n")
t = int(lines[0])
for i in range(1, t + 1):
    s = lines[i].strip()
    last = s[len(s) - 1]
    if last in "02468":
        print("EVEN")
    else:
        print("ODD")
