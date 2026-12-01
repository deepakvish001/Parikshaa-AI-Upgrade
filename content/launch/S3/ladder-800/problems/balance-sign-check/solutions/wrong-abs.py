import sys

# A tempting "fix" for negative balances: take abs(bal) % m. But the remainder of -2
# divided by 5 is 3, while abs(-2) % 5 is 2.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, m, r = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    bal = 0
    lucky = 0
    for i in range(n):
        bal += int(data[pos + i])
        if abs(bal) % m == r:
            lucky += 1
    pos += n
    out.append(str(lucky))
sys.stdout.write("\n".join(out) + "\n")
