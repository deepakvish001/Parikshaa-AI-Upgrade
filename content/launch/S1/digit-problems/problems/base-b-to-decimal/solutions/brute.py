# A different way: Python's int() can read a text in any base from 2 to 36.
# The digits of x are given as text, so int(text, b) does the whole job.
import sys

data = sys.stdin.read().split()
b = int(data[0])
print(int(data[1], b))
