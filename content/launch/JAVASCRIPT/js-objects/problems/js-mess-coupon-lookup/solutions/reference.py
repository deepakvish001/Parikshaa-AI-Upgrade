import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
known = {}
for i in range(n):
    known[data[2 + 2 * i]] = data[3 + 2 * i]
for roll in data[2 + 2 * n:2 + 2 * n + q]:
    what = known.get(roll, "nomess")
    print("no record" if what.startswith("no") else what)
