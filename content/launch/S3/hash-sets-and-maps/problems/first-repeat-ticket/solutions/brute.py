import sys

# Plainly correct, O(n^2) and no hashing: for each position j, look at every earlier
# position i. The first j that matches an earlier ticket gives the answer.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(t) for t in data[1:1 + n]]
answer = "NONE"
for j in range(n):
    if any(a[i] == a[j] for i in range(j)):
        answer = str(a[j])
        break
print(answer)
