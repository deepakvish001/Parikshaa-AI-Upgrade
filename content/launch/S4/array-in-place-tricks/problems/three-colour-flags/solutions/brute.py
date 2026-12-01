import sys

# Plainly correct: follow the statement's steps word for word on 1-based places, with a helper
# that swaps 2 places and counts the swap only when the 2 colours differ.
data = sys.stdin.read().split()
n = int(data[0])
row = [None] + [int(x) for x in data[1:1 + n]]
counted = 0


def swap_places(i, j):
    global counted
    if row[i] != row[j]:
        counted += 1
    row[i], row[j] = row[j], row[i]


low, mid, high = 1, 1, n
while mid <= high:
    colour = row[mid]
    if colour == 0:
        swap_places(low, mid)
        low += 1
        mid += 1
    elif colour == 1:
        mid += 1
    else:
        swap_places(mid, high)
        high -= 1
assert row[1:] == sorted(row[1:])
print(" ".join(map(str, row[1:])))
print(counted)
