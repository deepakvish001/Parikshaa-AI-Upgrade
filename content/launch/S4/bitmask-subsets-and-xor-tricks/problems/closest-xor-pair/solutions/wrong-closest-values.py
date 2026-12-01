import sys

# Bug: thinks the most alike codes are the closest numbers. It finds the pair with the smallest
# difference a[i + 1] - a[i] in sorted order and prints that pair's XOR. But 7 and 8 differ by 1
# while 7 ^ 8 = 15, and 8 and 10 differ by 2 while 8 ^ 10 = 2.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = sorted(int(x) for x in data[1:1 + n])
best_gap, best_i = None, 0
for i in range(1, n):
    gap = a[i] - a[i - 1]
    if best_gap is None or gap < best_gap:
        best_gap, best_i = gap, i
print(a[best_i - 1] ^ a[best_i])
