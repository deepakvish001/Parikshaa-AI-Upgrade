import sys


def rounds_to_settle(h):
    st_h, st_r = [], []
    best = 0
    for x in h:
        r = 0
        while st_h and st_h[-1] <= x:
            r = max(r, st_r[-1])
            st_h.pop()
            st_r.pop()
        r = r + 1  # forgets that a student with nobody taller in front never steps out
        st_h.append(x)
        st_r.append(r)
        best = max(best, r)
    return best


data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    out.append(str(rounds_to_settle([int(v) for v in data[pos + 1:pos + 1 + n]])))
    pos += 1 + n
print("\n".join(out))
