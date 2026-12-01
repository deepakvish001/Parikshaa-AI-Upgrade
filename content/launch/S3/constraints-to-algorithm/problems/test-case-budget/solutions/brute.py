import sys

# Plainly correct: count the steps the way an O(n^2) loop does them, n steps n times.
data = sys.stdin.read().split()
t = int(data[0])
total = 0
for i in range(t):
    n = int(data[1 + i])
    for _ in range(n):
        total += n
print(total)
print("YES" if total <= 100000000 else "NO")
