import sys

# Plainly correct: look at every substring s[i..j], keep it if it reads the same backwards,
# and count the different ones with a set.
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
found = set()
for i in range(n):
    for j in range(i + 1, n + 1):
        t = s[i:j]
        if t == t[::-1]:
            found.add(t)
print(len(found))
