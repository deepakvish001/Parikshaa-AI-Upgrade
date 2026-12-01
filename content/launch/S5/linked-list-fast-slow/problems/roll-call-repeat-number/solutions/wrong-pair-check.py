import sys

# Slow idea with O(1) extra memory and no changes: compare every pair of slips.
# Correct, but about n^2 / 2 comparisons when the two copies are near the end.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    a = [int(x) for x in data[pos:pos + n + 1]]
    pos += n + 1
    answer = -1
    for i in range(n + 1):
        x = a[i]
        for j in range(i + 1, n + 1):
            if a[j] == x:
                answer = x
                break
        if answer != -1:
            break
    out.append(str(answer))
print("\n".join(out))
