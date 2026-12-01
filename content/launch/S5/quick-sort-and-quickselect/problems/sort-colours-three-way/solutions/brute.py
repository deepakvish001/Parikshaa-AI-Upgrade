import sys

# Brute force: follow the statement's rules literally on a Python string, rebuilding the
# string for every swap (slow, O(n) per swap, but easy to trust).
data = sys.stdin.read().split()
s = data[1]


def swapped(t, i, j):
    i, j = min(i, j), max(i, j)
    return t[:i] + t[j] + t[i + 1:j] + t[i] + t[j + 1:]


lo, mid, hi, swaps = 0, 0, len(s) - 1, 0
while mid <= hi:
    if s[mid] == "R":
        if lo != mid:
            s = swapped(s, lo, mid)
            swaps += 1
        lo += 1
        mid += 1
    elif s[mid] == "W":
        mid += 1
    else:
        if mid != hi:
            s = swapped(s, mid, hi)
            swaps += 1
        hi -= 1
assert s == "R" * s.count("R") + "W" * s.count("W") + "B" * s.count("B")
print(s)
print(swaps)
