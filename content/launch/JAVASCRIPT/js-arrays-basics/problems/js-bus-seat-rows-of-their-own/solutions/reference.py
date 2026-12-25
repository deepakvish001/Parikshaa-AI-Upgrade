import sys
t = sys.stdin.read().split()
rows, cols, q = int(t[0]), int(t[1]), int(t[2])
booked = {}
for i in range(q):
    key = (int(t[3 + 3 * i]), int(t[4 + 3 * i]))
    if key in booked:
        print("taken")
    else:
        booked[key] = t[5 + 3 * i]
        print("ok")
for r in range(1, rows + 1):
    print("".join(booked.get((r, c), ".") for c in range(1, cols + 1)))
