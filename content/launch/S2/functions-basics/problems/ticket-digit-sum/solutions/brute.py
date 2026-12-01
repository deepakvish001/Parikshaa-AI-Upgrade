import sys

# Brute force: no function. The digit loop is written out twice inside the main loop,
# once for each ticket. Correct, but every fix must be made in both copies.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    sa = 0
    while a > 0:
        sa += a % 10
        a //= 10
    sb = 0
    while b > 0:
        sb += b % 10
        b //= 10
    out.append("FIRST" if sa > sb else "SECOND" if sa < sb else "EQUAL")
print("\n".join(out))
