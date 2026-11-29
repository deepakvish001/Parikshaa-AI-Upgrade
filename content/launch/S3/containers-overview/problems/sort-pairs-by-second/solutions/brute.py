import sys

# Plainly correct: pick the order that should come next again and again (selection sort).
# "Comes first" is written out: smaller day, and on the same day the smaller order number.
data = sys.stdin.read().split()
n = int(data[0])
left = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]


def comes_first(x, y):
    if x[1] != y[1]:
        return x[1] < y[1]
    return x[0] < y[0]


lines = []
while left:
    best = 0
    for i in range(1, len(left)):
        if comes_first(left[i], left[best]):
            best = i
    a, b = left.pop(best)
    lines.append(f"{a} {b}")
print("\n".join(lines))
