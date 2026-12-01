# Reads the input line by line, so each machine's readings are one whole line and a stop in the
# middle can never spill into the next machine. Then it scans the list with a while loop.
import sys

lines = sys.stdin.read().split("\n")
t = int(lines[0])
for c in range(t):
    readings = [int(v) for v in lines[2 + 2 * c].split()]
    i = 0
    while i < len(readings) and readings[i] <= 1000:
        i = i + 1
    if i == len(readings):
        print(0)
    else:
        print(i + 1)
