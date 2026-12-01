import sys

# Bug: greedy. Every move it detaches the heavier of the 2 end wagons (the front one on a tie)
# and stops when x is reached or passed. A heavy end wagon can overshoot x, while lighter
# wagons from the other end would have hit it exactly, and fewer moves are not always heavier ones.
data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
w = [int(v) for v in data[2:2 + n]]
lo, hi = 0, n - 1
moves = 0
while x > 0 and lo <= hi:
    if w[lo] >= w[hi]:
        x -= w[lo]
        lo += 1
    else:
        x -= w[hi]
        hi -= 1
    moves += 1
print(moves if x == 0 else -1)
