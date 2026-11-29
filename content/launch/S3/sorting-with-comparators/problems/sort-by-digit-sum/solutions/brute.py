import sys

# Plainly correct: pick the number that should come first among those left, again and again
# (selection sort). The digit sum is worked out from the decimal text. O(n^2): small tests only.
data = sys.stdin.read().split()
n = int(data[0])
values = [int(x) for x in data[1:1 + n]]


def digit_sum(v):
    return sum(int(c) for c in str(v))


def goes_first(a, b):
    if digit_sum(a) != digit_sum(b):
        return digit_sum(a) < digit_sum(b)
    return a < b


left = values[:]
order = []
while left:
    best = 0
    for i in range(1, len(left)):
        if goes_first(left[i], left[best]):
            best = i
    order.append(left.pop(best))
print(" ".join(map(str, order)))
