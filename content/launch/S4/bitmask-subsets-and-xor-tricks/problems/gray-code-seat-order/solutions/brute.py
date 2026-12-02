import sys

# Follows the printing rule of the statement literally, 1 level at a time:
# the order for n bits is the order for n - 1 bits, then the same order reversed with bit n - 1 set.


def code_at(i, n):
    if n == 0:
        return 0
    half = 1 << (n - 1)
    if i < half:
        return code_at(i, n - 1)
    return half | code_at(2 * half - 1 - i, n - 1)


def seat_of(v, n):
    if n == 0:
        return 0
    half = 1 << (n - 1)
    if v < half:
        return seat_of(v, n - 1)
    return 2 * half - 1 - seat_of(v - half, n - 1)


data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
out = []
for k in range(q):
    kind, val = data[2 + 2 * k], int(data[3 + 2 * k])
    out.append(code_at(val, n) if kind == "pos" else seat_of(val, n))
print("\n".join(map(str, out)))
