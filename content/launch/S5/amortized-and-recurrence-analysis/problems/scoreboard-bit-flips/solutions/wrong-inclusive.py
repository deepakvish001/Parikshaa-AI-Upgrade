import sys


def flips_from_zero(n):
    total = 0
    step = 1
    while step <= n:
        total += n // step
        step *= 2
    return total


data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for q in range(t):
    a, b = int(data[1 + 2 * q]), int(data[2 + 2 * q])
    # Bug: thinks "from a to b" means the increments of a, a + 1, ..., b, which is one increment too many.
    out.append(str(flips_from_zero(b + 1) - flips_from_zero(a)))
print("\n".join(out))
