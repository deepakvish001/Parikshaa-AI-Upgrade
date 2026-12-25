import sys


def no(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
n, m = int(data[0]), int(data[1])
friends = [set() for _ in range(n + 1)]
for i in range(m):
    u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    friends[u].add(v)
    friends[v].add(u)
out = open(sys.argv[3]).read().split()
if not out or not all(t.isdigit() and len(t) <= 7 for t in out):
    no("the output must be whole numbers")
k = int(out[0])
ring = [int(t) for t in out[1:]]
if k < 3 or k > n or len(ring) != k:
    no("wrong size of the ring or wrong number of tokens")
if any(p < 1 or p > n for p in ring) or len(set(ring)) != k:
    no("the people of the ring must be different numbers from 1 to n")
for i in range(k):
    if ring[i] not in friends[ring[i - 1]]:
        no("two neighbours in the ring are not friends")
inside = set(ring)
if not any(friends[p] <= inside for p in ring):
    no("nobody in the ring has all friends inside it")
