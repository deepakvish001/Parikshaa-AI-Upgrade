import sys

# Brute force: collect the positions of all negative readings, then print the smallest one (or 0).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    places = [k + 1 for k in range(n) if a[k] < 0]
    print(min(places) if places else 0)
