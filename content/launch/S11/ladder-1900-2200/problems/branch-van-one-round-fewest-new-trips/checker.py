import sys


def fail(msg):
    print(msg)
    sys.exit(1)


data = list(map(int, open(sys.argv[1]).read().split()))
n, m = data[0], data[1]
edges = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
expected = int(open(sys.argv[2]).read().split()[0])
out = open(sys.argv[3]).read().split()
try:
    vals = [int(x) for x in out]
except ValueError:
    fail("not a number")
if not vals:
    fail("empty output")
k = vals[0]
if k < 0 or len(vals) != 1 + 2 * k:
    fail("wrong number of values")
if k > expected:
    fail("more extra trips than needed")
for i in range(k):
    a, b = vals[1 + 2 * i], vals[2 + 2 * i]
    if not (1 <= a <= n and 1 <= b <= n) or a == b:
        fail("bad trip")
    edges.append((a, b))
balance = [0] * (n + 1)
parent = list(range(n + 1))


def find(x):
    while parent[x] != x:
        parent[x] = parent[parent[x]]
        x = parent[x]
    return x


used = set()
for a, b in edges:
    balance[a] += 1
    balance[b] -= 1
    used.add(a)
    used.add(b)
    parent[find(a)] = find(b)
if any(balance):
    fail("arrivals and departures differ at some branch")
if len({find(x) for x in used}) > 1:
    fail("the round is not in one piece")
if k < expected:
    fail("fewer trips than the reference: checker error")
