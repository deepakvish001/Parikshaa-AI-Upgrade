import sys

# Brute force: build real Station objects with next references, walk both routes to their last
# objects, and compare the objects with "is" (identity), the way Java compares references with ==.


class Station:
    def __init__(self, code):
        self.code = code
        self.next = None


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, x, y = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    st = [None] + [Station(int(v)) for v in data[pos:pos + n]]
    pos += n
    for i in range(1, n + 1):
        j = int(data[pos + i - 1])
        st[i].next = st[j] if j != 0 else None
    pos += n

    def last(s):
        while s.next is not None:
            s = s.next
        return s

    out.append("YES" if last(st[x]) is last(st[y]) else "NO")
print("\n".join(out))
