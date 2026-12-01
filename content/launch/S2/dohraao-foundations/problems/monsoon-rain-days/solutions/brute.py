import sys

# Brute force: try every start day, walk forward while it rains, and keep the longest (the first on a tie).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    rain = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    best_len, best_start = 0, 0
    for s in range(n):
        length = 0
        while s + length < n and rain[s + length] > 0:
            length += 1
        if length > best_len:
            best_len, best_start = length, s + 1
    print(best_len, best_start)
