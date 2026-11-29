import sys

# Bug: correct answers, but it checks every pair. For n = 2 * 10^5 that is about 2 * 10^10 pairs.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
count = 0
for i in range(n):
    ai = a[i]
    for j in range(i + 1, n):
        if (ai + a[j]) % 2 == 0:
            count += 1
print(count)
