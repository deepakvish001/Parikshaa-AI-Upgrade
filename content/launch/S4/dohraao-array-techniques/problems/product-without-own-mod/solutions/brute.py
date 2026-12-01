import sys

# For every village, multiply the counts of all the other villages. O(n^2).
MOD = 10**9 + 7
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
ans = []
for i in range(n):
    p = 1
    for j in range(n):
        if j != i:
            p = p * a[j] % MOD
    ans.append(p)
print(" ".join(map(str, ans)))
