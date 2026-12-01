import sys

# Plainly correct: try every pair i < j.
data = sys.stdin.read().split()
n, target = int(data[0]), int(data[1])
a = list(map(int, data[2:2 + n]))
ok = any(a[i] + a[j] == target for i in range(n) for j in range(i + 1, n))
print("YES" if ok else "NO")
