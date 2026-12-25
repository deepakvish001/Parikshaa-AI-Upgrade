import sys

data = list(map(int, open(sys.argv[1]).read().split()))
n, m, s, t = data[:4]
links = list(zip(data[4::2], data[5::2]))
expected = open(sys.argv[2]).read().split()


def reject(reason):
    print(reason)
    sys.exit(1)


try:
    words = open(sys.argv[3]).read().split()
    if len(words) > n:
        reject("too many numbers")
    route = [int(x) for x in words]
except ValueError:
    reject("the output is not a list of integers")
if not route:
    reject("the output is empty")
if route == [-1]:
    if expected != ["-1"]:
        reject("there is an order, but the answer says there is none")
    sys.exit(0)
if sorted(route) != list(range(1, n + 1)):
    reject("the output does not hold every station exactly once")
if route[0] != s or route[-1] != t:
    reject("the order does not start with s and end with t")
day = [0] * (n + 1)
for i, v in enumerate(route):
    day[v] = i
earlier, later = [False] * (n + 1), [False] * (n + 1)
for a, b in links:
    if day[a] > day[b]:
        a, b = b, a
    later[a] = True
    earlier[b] = True
# the open side stays connected exactly when each new station has an open neighbour; the closed side the same way
for v in route:
    if v != s and not earlier[v]:
        reject(f"station {v} opens with no open neighbour")
    if v != t and not later[v]:
        reject(f"station {v} opens as the last contact of its closed part")
if expected == ["-1"]:
    reject("this order is right, but the reference found none")
