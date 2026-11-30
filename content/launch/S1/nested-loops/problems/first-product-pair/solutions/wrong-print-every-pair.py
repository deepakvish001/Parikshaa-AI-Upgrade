import sys

n, t = (int(x) for x in sys.stdin.read().split()[:2])
found = False
for a in range(1, n + 1):
    for b in range(a, n + 1):
        if a * b == t:
            print(a, b)            # prints at once, and the break leaves only the b loop
            found = True
            break
if not found:
    print("NONE")
