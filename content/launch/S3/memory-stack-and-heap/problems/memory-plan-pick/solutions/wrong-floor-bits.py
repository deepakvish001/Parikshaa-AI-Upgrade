import sys

# Bug: a bit array of n flags needs ceil(n / 8) bytes, but this uses n // 8.
# When n = 8L + r with 1 <= r <= 7, the last few flags get no byte, and BIT is chosen wrongly.
data = sys.stdin.read().split()
t = int(data[0])
lines = []
for q in range(t):
    n, m = int(data[1 + 2 * q]), int(data[2 + 2 * q])
    limit = m * 1024 * 1024
    if 4 * n <= limit:
        lines.append("INT")
    elif n <= limit:
        lines.append("BYTE")
    elif n // 8 <= limit:
        lines.append("BIT")
    else:
        lines.append("NONE")
print("\n".join(lines))
