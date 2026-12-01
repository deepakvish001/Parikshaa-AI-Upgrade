import sys

# Bug: counts only the passes that made a swap and forgets the last pass, the one that finds no swap and is
# what tells Mrs. Kaur to stop. Every answer for n >= 2 is 1 too small.
data = sys.stdin.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
passes = 0
while True:
    swapped = False
    for j in range(n - 1):
        if h[j] > h[j + 1]:
            h[j], h[j + 1] = h[j + 1], h[j]
            swapped = True
    if not swapped:
        break
    passes += 1
print(passes)
