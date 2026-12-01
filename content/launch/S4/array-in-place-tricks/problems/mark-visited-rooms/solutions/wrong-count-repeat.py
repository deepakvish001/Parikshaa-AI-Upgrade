import sys

# Mistake: adds 1 to the count before checking the mark, so the repeated room is counted as a
# new room too. The count is 1 too large.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [0] + [int(x) for x in data[1:1 + n]]
r = 1
count = 0
while True:
    count += 1
    if a[r] < 0:
        break
    a[r] = -a[r]
    r = -a[r]
print(count, r)
