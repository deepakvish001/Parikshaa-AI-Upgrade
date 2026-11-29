import sys

# Brute force: visit every cell and test whether it is on a diagonal (r == c, or r + c == n - 1).
data = sys.stdin.read().split()
n = int(data[0])
main_sum = 0
other_sum = 0
k = 1
for r in range(n):
    for c in range(n):
        v = int(data[k])
        k += 1
        if r == c:
            main_sum += v
        if r + c == n - 1:
            other_sum += v
print(abs(main_sum - other_sum))
