import sys

# WRONG: finds the starting crowd correctly but reports the largest crowd as the highest
# point of the running change alone, forgetting the people who were inside from the start.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    s = data[pos + 1].decode()
    pos += 2
    cur = low = high = 0
    for ch in s:
        cur += 1 if ch == "+" else -1
        low = min(low, cur)
        high = max(high, cur)
    out.append(f"{-low} {high}")
sys.stdout.write("\n".join(out) + "\n")
