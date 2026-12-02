import sys

# Mistake: lets each team walk the whole row. The loop stops only when one team runs out of
# boxes, so the 2 teams can cross and both "unload" the same box. On 1 3 1 1 4 it prints 10
# (the whole row for both teams) instead of 5.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
front, back, fsum, bsum, best = 0, 0, 0, 0, 0
while True:
    if fsum == bsum:
        best = fsum
    if front == n or back == n:
        break
    if fsum <= bsum:
        fsum += a[front]
        front += 1
    else:
        back += 1
        bsum += a[n - back]
print(best)
