import sys


# Wrong: checks only k < n. In Python a[-1] does not crash: it quietly gives the LAST box,
# so a negative locker number prints a value instead of INVALID.
def is_valid_index(a, k):
    return k < len(a)


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
q = int(data[1 + n])
out = []
for t in range(q):
    k = int(data[2 + n + t])
    if is_valid_index(a, k):
        out.append(str(a[k]))
    else:
        out.append("INVALID")
print("\n".join(out))
