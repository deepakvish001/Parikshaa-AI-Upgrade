import sys

# Plainly correct: try every pair i < j in order and print the first that works, or -1.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n, x = int(data[pos]), int(data[pos + 1])
    a = [int(v) for v in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    ans = "-1"
    for i in range(n):
        for j in range(i + 1, n):
            if a[i] + a[j] == x:
                ans = f"{i + 1} {j + 1}"
                break
        if ans != "-1":
            break
    lines.append(ans)
print("\n".join(lines))
