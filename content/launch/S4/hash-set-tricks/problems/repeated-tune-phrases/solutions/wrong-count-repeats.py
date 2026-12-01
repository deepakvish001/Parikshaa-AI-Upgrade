import sys

# Wrong: adds 1 every time a phrase is met again, so a phrase sung 3 times is counted 2 times.
# The question asks for the number of different phrases.
data = sys.stdin.buffer.read().split()
n, L = int(data[0]), int(data[1])
s = data[2].decode()
seen = set()
repeats = 0
for i in range(n - L + 1):
    p = s[i:i + L]
    if p in seen:
        repeats += 1
    else:
        seen.add(p)
print(repeats)
