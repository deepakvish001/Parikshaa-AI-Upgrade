import sys

# Brute force: for each question, walk every box from 0 to n - 1 and stop at the box whose index is k.
# If the walk ends without meeting k, there is no such box.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
q = int(data[1 + n])
out = []
for t in range(q):
    k = int(data[2 + n + t])
    answer = "INVALID"
    for i in range(n):
        if i == k:
            answer = str(a[i])
            break
    out.append(answer)
print("\n".join(out))
