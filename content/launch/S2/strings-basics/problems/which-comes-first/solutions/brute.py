import sys


# Brute force: walk both words from index 0 and decide at the first different character
# by its code; if one word runs out first, the shorter one comes first.
def first_in_order(a, b):
    i = 0
    while i < len(a) and i < len(b):
        if ord(a[i]) < ord(b[i]):
            return a
        if ord(a[i]) > ord(b[i]):
            return b
        i += 1
    if len(a) < len(b):
        return a
    if len(b) < len(a):
        return b
    return "EQUAL"


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(first_in_order(data[1 + 2 * k], data[2 + 2 * k]) for k in range(t)))
