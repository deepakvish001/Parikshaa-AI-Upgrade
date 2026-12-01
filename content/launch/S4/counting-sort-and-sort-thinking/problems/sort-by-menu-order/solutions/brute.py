import sys

# Plainly correct: go through the menu card in order and, for every menu dish, take every
# plate of that dish from the orders. Then put the plates that are not on the card at the
# end, sorted by code. O(n * m), fine for small tests.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
out = []
for code in b:
    for x in a:
        if x == code:
            out.append(x)
on_menu = set(b)
out += sorted(x for x in a if x not in on_menu)
print(" ".join(map(str, out)))
