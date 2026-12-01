import sys

# Plainly correct: selection sort with the comparison written out letter by letter.
# O(n^2 * 20): small tests only.
data = sys.stdin.read().split()
alphabet = data[0]
n = int(data[1])
words = data[2:2 + n]


def goes_first(a, b):
    for x, y in zip(a, b):
        if x != y:
            return alphabet.index(x) < alphabet.index(y)
    return len(a) < len(b)


left = words[:]
order = []
while left:
    best = 0
    for i in range(1, len(left)):
        if goes_first(left[i], left[best]):
            best = i
    order.append(left.pop(best))
print("\n".join(order))
