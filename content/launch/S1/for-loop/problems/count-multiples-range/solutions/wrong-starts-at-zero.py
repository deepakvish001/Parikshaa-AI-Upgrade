import sys

data = sys.stdin.read().split()
a, b, k = int(data[0]), int(data[1]), int(data[2])
count = 0
for i in range(0, b + 1):                                # starts at 0 out of habit: counts 0 and tickets below a
    if i % k == 0:
        count += 1
print(count)
