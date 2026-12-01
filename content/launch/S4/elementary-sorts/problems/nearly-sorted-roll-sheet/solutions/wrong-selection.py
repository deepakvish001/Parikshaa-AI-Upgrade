import sys

# Correct answers, but too slow: selection sort scans the whole rest of the sheet for every
# position, whatever k is. With n = 10^5 that is about 5 * 10^9 comparisons.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[2:2 + n]]
for i in range(n - 1):
    m = i
    for j in range(i + 1, n):
        if a[j] < a[m]:
            m = j
    a[i], a[m] = a[m], a[i]
print(" ".join(map(str, a)))
