import sys


# Wrong: maps a position in the right half to p - middle + 1, as if the right copy
# started at the middle itself. Every position right of the middle is read one place too far.
def mark_at(k, p):
    if k == 1:
        return 1
    middle = 1 << (k - 1)
    if p == middle:
        return k
    if p < middle:
        return mark_at(k - 1, p)
    return mark_at(k - 1, p - middle + 1)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(str(mark_at(int(data[1 + 2 * q]), int(data[2 + 2 * q]))))
print("\n".join(out))
