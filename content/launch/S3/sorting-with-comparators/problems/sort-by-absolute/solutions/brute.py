import sys

# Plainly correct: selection sort with the rule written out. O(n^2): small tests only.
data = sys.stdin.read().split()
n = int(data[0])
vals = [int(x) for x in data[1:1 + n]]


def goes_first(a, b):
    size_a = a if a >= 0 else -a
    size_b = b if b >= 0 else -b
    if size_a != size_b:
        return size_a < size_b
    return a < 0 <= b   # same size: the negative one first


left = vals[:]
order = []
while left:
    best = 0
    for i in range(1, len(left)):
        if goes_first(left[i], left[best]):
            best = i
    order.append(left.pop(best))
print(" ".join(map(str, order)))
