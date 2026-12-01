import sys

# Brute force: from every day, walk forward to the first day whose level is more than c above.
data = sys.stdin.read().split()
n, c = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ans = []
for d in range(n):
    w = -1
    for j in range(d + 1, n):
        if a[j] > a[d] + c:
            w = j - d
            break
    ans.append(w)
print(" ".join(map(str, ans)))
