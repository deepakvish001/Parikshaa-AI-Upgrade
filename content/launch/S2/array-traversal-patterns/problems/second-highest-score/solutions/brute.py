import sys

# Brute force: two walks. The first finds the top score. The second finds the
# largest score that is strictly below the top; if there is none, print NONE.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    top = a[0]
    for x in a:
        if x > top:
            top = x
    best_below = None
    for x in a:
        if x < top and (best_below is None or x > best_below):
            best_below = x
    print("NONE" if best_below is None else best_below)
