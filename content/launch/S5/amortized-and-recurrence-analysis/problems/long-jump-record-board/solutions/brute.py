import sys

# Brute force: keep every jump ever written, with a flag "still on the board".
# For a new jump, walk back over the whole history from the newest entry and wipe the
# entries that are still on the board and not longer than it, until one longer entry is found.
data = sys.stdin.read().split()
n = int(data[0])
hist = []
alive = []
total = most = 0
for i in range(n):
    h = int(data[1 + i])
    removed = 0
    j = len(hist) - 1
    while j >= 0:
        if alive[j]:
            if hist[j] <= h:
                alive[j] = False
                removed += 1
            else:
                break
        j -= 1
    hist.append(h)
    alive.append(True)
    total += removed
    most = max(most, removed)
print(total, most, sum(alive))
