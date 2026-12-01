import sys

# Plainly correct: for every student i, look through the whole list for any student j
# whose room is a[i] + 1.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
count = 0
for i in range(n):
    for j in range(n):
        if a[j] == a[i] + 1:
            count += 1
            break
print(count)
