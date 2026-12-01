import sys
from bisect import bisect_left

# Bug: sorts ALL the values and prints each value's place in that full list. That counts the
# smaller values that arrive LATER too: for 40 10 70 it prints 1 0 2 instead of 0 0 2.
data = sys.stdin.buffer.read().split()
n = int(data[0])
vals = list(map(int, data[1:1 + n]))
srt = sorted(vals)
sys.stdout.write(" ".join(str(bisect_left(srt, v)) for v in vals) + "\n")
