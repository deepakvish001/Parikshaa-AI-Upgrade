import sys

# Simplest check: a loop over every neighbouring pair; the first pair that goes down is the answer.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(v) for v in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    answer = "SORTED"
    for i in range(n - 1):
        if a[i] > a[i + 1]:
            answer = str(i)
            break
    out.append(answer)
print("\n".join(out))
