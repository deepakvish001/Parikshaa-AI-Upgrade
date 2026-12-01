import sys

# Bug: counts the tests whose total is at most x (<=). A test that takes exactly x minutes
# leaves no time to check the answers, so it must not be counted.
data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
t = sorted(int(v) for v in data[2:2 + n])
count = 0
for i in range(n - 2):
    need = x - t[i]
    l, r = i + 1, n - 1
    while l < r:
        if t[l] + t[r] <= need:
            count += r - l
            l += 1
        else:
            r -= 1
print(count)
