import sys

# Brute force: walk every seat with a seat counter that starts at 1, and keep the roll
# number when the seat number is odd.
data = sys.stdin.read().split()
n = int(data[0])
rolls = data[1:1 + n]
picked = []
seat = 1
for r in rolls:
    if seat % 2 == 1:
        picked.append(r)
    seat += 1
print(" ".join(picked))
