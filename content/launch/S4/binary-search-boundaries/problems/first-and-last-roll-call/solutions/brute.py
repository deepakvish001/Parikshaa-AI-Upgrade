import sys

# Plainly correct: for every asked room, walk the whole sheet and remember the first and the last line that has it.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for k in range(q):
    x = int(data[2 + n + k])
    first, last = -1, -1
    for i in range(n):
        if a[i] == x:
            if first == -1:
                first = i + 1
            last = i + 1
    out.append(f"{first} {last}")
print("\n".join(out))
