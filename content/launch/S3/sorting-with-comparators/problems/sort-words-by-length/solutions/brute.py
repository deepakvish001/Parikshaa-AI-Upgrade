import sys

# Plainly correct, O(n^2): insertion sort that compares lengths, and the words only when the lengths tie.
data = sys.stdin.read().split()
n = int(data[0])
w = data[1:1 + n]


def before(x, y):
    if len(x) != len(y):
        return len(x) < len(y)
    return x < y


for i in range(1, n):
    j = i
    while j > 0 and before(w[j], w[j - 1]):
        w[j], w[j - 1] = w[j - 1], w[j]
        j -= 1
print(" ".join(w))
