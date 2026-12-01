import sys

# Bug (speed): the answers are right, but every request is compared with every accepted
# booking. When all 4 * 10^4 requests are accepted that is about 8 * 10^8 comparisons, far
# too slow in Python.
data = sys.stdin.buffer.read().split()
n = int(data[0])
booked_l = []
booked_r = []
lines = []
for j in range(n):
    l = int(data[1 + 2 * j])
    r = int(data[2 + 2 * j])
    clash = False
    for k in range(len(booked_l)):
        if l < booked_r[k] and booked_l[k] < r:
            clash = True
            break
    if clash:
        lines.append("REJECT")
    else:
        booked_l.append(l)
        booked_r.append(r)
        lines.append("ACCEPT")
sys.stdout.write("\n".join(lines) + "\n")
