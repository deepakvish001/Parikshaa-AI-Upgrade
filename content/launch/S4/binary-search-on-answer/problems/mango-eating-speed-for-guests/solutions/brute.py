import sys

# Plainly correct: try every speed s = 1, 2, 3, ... and stop at the first one that peels
# every crate in at most h hours. s = max(a) always works, so the loop always stops.
data = sys.stdin.read().split()
n, h = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
s = 1
while sum((x + s - 1) // s for x in a) > h:
    s += 1
print(s)
