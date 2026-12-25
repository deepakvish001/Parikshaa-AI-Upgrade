import sys
t = sys.stdin.read().split()
p = 0
m = int(t[p])
p += 1
numbers, first = [], []
for _ in range(m):
    numbers.append(t[p])
    k = int(t[p + 1])
    p += 2
    first.append(tuple(t[p:p + k]))
    p += k
q = int(t[p])
p += 1
versions = [first]
for _ in range(q):
    v, r, s, name = int(t[p]), int(t[p + 1]) - 1, int(t[p + 2]) - 1, t[p + 3]
    p += 4
    old = versions[v]
    if old[r][s] == name:
        print("same", m)
        versions.append(old)
    else:
        print("new", m - 1)
        new = list(old)
        new[r] = old[r][:s] + (name,) + old[r][s + 1:]
        versions.append(new)
for version in versions:
    for number, stops in zip(numbers, version):
        print(number + ": " + " ".join(stops))
