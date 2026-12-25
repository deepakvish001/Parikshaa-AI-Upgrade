import sys

data = open(sys.argv[1]).read().split()
out = open(sys.argv[3]).read().split()


def fail(why):
    print(why)
    sys.exit(1)


n, m = int(data[0]), int(data[1])
a = data[2:2 + n]
b = data[2 + n:2 + 2 * n]
if len(out) != 1 or len(out[0]) != n or set(out[0]) - {"A", "B"}:
    fail("expected one string of n letters A or B")
s = out[0]
inside = [0] * n
at = 2 + 2 * n
for i in range(m):
    u, v = int(data[at + 2 * i]) - 1, int(data[at + 2 * i + 1]) - 1
    if s[u] == s[v]:
        inside[u] += 1
        inside[v] += 1
for i in range(n):
    if inside[i] > int(a[i] if s[i] == "A" else b[i]):
        fail("member %d has too many rivals in the same hall" % (i + 1))
