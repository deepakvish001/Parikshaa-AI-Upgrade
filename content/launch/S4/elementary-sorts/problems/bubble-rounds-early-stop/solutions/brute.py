import sys

# Plainly correct: run bubble sort with the early stop and count every pass, the last one (no swap) included.
data = sys.stdin.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
passes = 0
if n > 1:
    while True:
        passes += 1
        swapped = False
        for j in range(n - 1):
            if h[j] > h[j + 1]:
                h[j], h[j + 1] = h[j + 1], h[j]
                swapped = True
        if not swapped:
            break
print(passes)
