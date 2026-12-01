import sys

# Plainly correct: for every start l (in increasing order), walk the end r to the right with
# boys minus girls, and keep the longest even group; a later group replaces it only when it
# is strictly longer, so ties keep the smallest start. O(n^2).
data = sys.stdin.read().split()
n = int(data[0])
s = data[1]
best, start = 0, 0
for l in range(n):
    b = 0
    for r in range(l, n):
        b += 1 if s[r] == "B" else -1
        if b == 0 and r - l + 1 > best:
            best, start = r - l + 1, l + 1
print(best, start)
