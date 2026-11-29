import sys

# Bug: halves the target instead of doubling the sapling, with floor division.
# b // 2 throws away a remainder: for a = 3, b = 7 it goes 7 -> 3 and prints 1,
# but 3 * 2 = 6 is still below 7, so the answer is 2.
data = sys.stdin.buffer.read().split()
t = int(data[0])
lines = []
for i in range(t):
    a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    k = 0
    while b > a:
        b //= 2
        k += 1
    lines.append(str(k))
sys.stdout.write("\n".join(lines) + "\n")
