import sys

# Plainly correct: look at every house number from 1 to n and check each digit.
# O(n * digits): small n only.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, a, b = int(data[pos]), data[pos + 1], data[pos + 2]
    pos += 3
    count = 0
    for x in range(1, n + 1):
        if all(c == a or c == b for c in str(x)):
            count += 1
    out.append(str(count))
print("\n".join(out))
