# A different way: write the number as text and read its first and last characters.
import sys

data = sys.stdin.read().split()
s = str(int(data[0]))
print(int(s[0]) + int(s[-1]))
