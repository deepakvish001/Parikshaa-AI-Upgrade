import sys

d = iter(map(int, sys.stdin.read().split()))
r, g, y, c, q = [next(d) for _ in range(5)]
full = [r, g, y]
names = ["RED", "GREEN", "YELLOW"]
s, left, broken = 0, r, False
for _ in range(q):
    op = next(d)
    if op == 1:
        t = next(d)
        if not broken:
            for _ in range(t):
                left -= 1
                if left == 0:
                    s = (s + 1) % 3
                    left = full[s]
    elif op == 2:
        if not broken and s == 1 and left > c:
            left = c
    elif op == 3:
        broken = True
    elif broken:
        broken, s, left = False, 0, r
    print("BLINK" if broken else names[s] + " " + str(left))
