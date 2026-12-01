import sys

sys.setrecursionlimit(10000)

best = None


# Wrong: the function returns nothing and never stops. Every time a leaf hits k it
# saves a copy of cur, so each new answer overwrites the old one. At the end best holds
# the LAST answer of the take-first order, not the first.
def find_all(a, i, s, k, cur):
    global best
    if i == len(a):
        if s == k:
            best = list(cur)
        return
    cur.append(i + 1)
    find_all(a, i + 1, s + a[i], k, cur)
    cur.pop()
    find_all(a, i + 1, s, k, cur)


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    a = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    best = None
    find_all(a, 0, 0, k, [])
    out.append("-1" if best is None else " ".join(map(str, best)))
print("\n".join(out))
