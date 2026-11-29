import sys

# Brute force: turn the roster one step at a time, but only k % n steps (more steps just repeat).
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n, k, d = int(data[pos]), int(data[pos + 1]), data[pos + 2]
    pos += 3
    names = data[pos:pos + n]
    pos += n
    for _ in range(k % n):
        if d == "L":
            names = names[1:] + names[:1]
        else:
            names = names[-1:] + names[:-1]
    print(" ".join(names))
