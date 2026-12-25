import sys


def fail(why):
    print(why)
    sys.exit(1)


with open(sys.argv[1]) as f:
    data = f.read().split()
with open(sys.argv[2]) as f:
    best = int(f.read().split()[0])
with open(sys.argv[3]) as f:
    out = f.read().split()
if not out or not all(t.isdigit() and len(t) < 7 for t in out):
    fail("expected only numbers")
size, group = int(out[0]), [int(t) for t in out[1:]]
if size != len(group):
    fail("the size does not match the list")
n, m = int(data[0]), int(data[1])
if any(not 1 <= x <= n for x in group) or group != sorted(set(group)):
    fail("costumes must be distinct, in range and increasing")
if size < best:
    fail("the group is not the largest")
after = [[] for _ in range(n + 1)]
for i in range(m):
    after[int(data[2 + 2 * i])].append(int(data[3 + 2 * i]))
chosen = set(group)
for x in group:
    seen = {x}
    stack = [x]
    while stack:
        for y in after[stack.pop()]:
            if y not in seen:
                if y in chosen:
                    fail(f"costume {x} can become costume {y}")
                seen.add(y)
                stack.append(y)
if size > best:
    fail("a larger group than the reference found: check the reference")
