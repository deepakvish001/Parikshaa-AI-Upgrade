import sys

# Plainly correct: try every 2 pairs (i, j) and (k, l) and check that they share no index and have
# the same sum. O(n^4), for the small tests only.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
pairs = [(i, j) for i in range(n) for j in range(i + 1, n)]
for p in range(len(pairs)):
    i, j = pairs[p]
    for q in range(p + 1, len(pairs)):
        k, l = pairs[q]
        if len({i, j, k, l}) == 4 and a[i] + a[j] == a[k] + a[l]:
            print("YES")
            print(i + 1, j + 1, k + 1, l + 1)
            sys.exit(0)
print("NO")
