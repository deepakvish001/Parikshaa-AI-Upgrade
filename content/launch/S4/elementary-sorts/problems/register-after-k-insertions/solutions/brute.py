import sys

# Plainly correct: run the k steps of insertion sort exactly as the teacher does.
# Step i takes sheet i + 1 (index i) and shifts every larger sheet in front of it one place right.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
for i in range(1, k + 1):
    key = a[i]
    j = i - 1
    while j >= 0 and a[j] > key:
        a[j + 1] = a[j]
        j -= 1
    a[j + 1] = key
print(" ".join(map(str, a)))
