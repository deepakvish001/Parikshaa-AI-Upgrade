import sys


sys.setrecursionlimit(10000)
data = [int(x) for x in sys.stdin.read().split()][1:]
at = [0]


def read():
    x = data[at[0]]
    at[0] += 1
    if not x:
        return None
    a = read()
    b = read()
    return (x, a, b)


def write(node, floor, out):
    if node is None:
        out.append(0)
        return
    x, a, b = node
    if floor % 2:
        a, b = b, a
    out.append(x)
    write(a, floor + 1, out)
    write(b, floor + 1, out)


out = []
write(read(), 1, out)
print(*out)
