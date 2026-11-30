import sys

# Plainly correct: try every j from left to right, and for each j every earlier i.
# The first j that has some i with a[i] == a[j] and j - i <= k is the answer; for that j the
# nearest such i is printed (the editorial proves there is only 1). O(n^2).
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
answer = "NO"
for j in range(n):
    best = -1
    for i in range(j):
        if a[i] == a[j] and j - i <= k:
            best = i
    if best != -1:
        answer = f"YES\n{best + 1} {j + 1}"
        break
print(answer)
