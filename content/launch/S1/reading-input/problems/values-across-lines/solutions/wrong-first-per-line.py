# Reads line by line and keeps only the first number of each line.
import sys

lines = sys.stdin.read().split("\n")
nums = []
for line in lines:
    parts = line.split()
    if parts:
        nums.append(parts[0])   # a second number on the same line is lost
print(" ".join(nums[:4]))
