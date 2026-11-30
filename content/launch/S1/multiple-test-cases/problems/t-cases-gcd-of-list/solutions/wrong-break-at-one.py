import sys

data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    pos += 1
    g = int(data[pos])
    pos += 1
    for i in range(n - 1):
        if g == 1:
            break                 # "the answer is 1 anyway": but the rest of this case is never read,
        x = int(data[pos])        # so the next case reads a leftover length as its n
        pos += 1
        a, b = g, x
        while b > 0:
            a, b = b, a % b
        g = a
    print(g)
