import sys


# Wrong: the helper swaps its own names a and b and returns nothing. In Python that only rebinds the
# function's local names; the caller's a and b are untouched, so every "S" day is lost.
def swap_gullaks(a, b):
    a, b = b, a


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    a, b, m = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    for _ in range(m):
        c = data[pos]
        pos += 1
        if c == "S":
            swap_gullaks(a, b)
        else:
            x = int(data[pos])
            pos += 1
            if c == "A":
                a += x
            else:
                b += x
    out.append(f"{a} {b}")
print("\n".join(out))
