import sys

# Plainly correct: try every start l, extend the end r, keep the number of odd and even
# readings, and count the stretches where they are equal.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
ans = 0
for l in range(n):
    odd = even = 0
    for r in range(l, n):
        if a[r] % 2 == 1:   # Python: -7 % 2 == 1, so this is right for negatives here
            odd += 1
        else:
            even += 1
        if odd == even:
            ans += 1
print(ans)
