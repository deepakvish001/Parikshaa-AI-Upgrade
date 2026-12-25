import sys


data = sys.stdin.read().split()
n = int(data[0])
total = 0
for i in range(1, n + 1):
    note = data[i]
    if note == "L":
        beats = 8
    elif note == "H":
        beats = 4
    elif note == "Q":
        beats = 2
    else:
        beats = 1
    total += beats  # viz: note
print(total)
