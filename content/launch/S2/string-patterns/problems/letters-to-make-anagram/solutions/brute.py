import sys

# Simple and correct: for each of the 26 letters, count it in both words with str.count
# and add the difference. (The slow "cross out matching letters" idea is in the editorial.)
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = data[1 + 2 * k], data[2 + 2 * k]
    out.append(str(sum(abs(a.count(ch) - b.count(ch)) for ch in "abcdefghijklmnopqrstuvwxyz")))
print("\n".join(out))
