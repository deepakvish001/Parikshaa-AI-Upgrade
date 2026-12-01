import sys


def matches_at(a, b, k):
    n = len(a)
    for i in range(n):
        if b[i] != a[(i + k) % n]:
            return False
    return True


# Wrong: tries only k = 0 (no turn) and k = 1 (one place), as if the wheel could only
# move one cabin. Every bigger turn is answered NO.
def find_rotation(a, b):
    for k in range(min(2, len(a))):
        if matches_at(a, b, k):
            return k
    return -1


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = [int(v) for v in data[pos + 1:pos + 1 + n]]
    b = [int(v) for v in data[pos + 1 + n:pos + 1 + 2 * n]]
    pos += 1 + 2 * n
    k = find_rotation(a, b)
    out.append("NO" if k == -1 else "YES " + str(k))
print("\n".join(out))
