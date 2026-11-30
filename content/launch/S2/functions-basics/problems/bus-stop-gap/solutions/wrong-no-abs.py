import sys


# Wrong: returns x - y and forgets that the first stop can be behind the second one,
# so it prints a negative distance such as -11.
def abs_diff(x, y):
    return x - y


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    x, y = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(abs_diff(x, y)))
print("\n".join(out))
