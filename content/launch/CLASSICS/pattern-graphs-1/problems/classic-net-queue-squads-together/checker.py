import sys


def reject(why):
    print(why)
    sys.exit(1)


data = open(sys.argv[1]).read().split()
expected = open(sys.argv[2]).read().split()
out = open(sys.argv[3]).read().split()
n, m, k = int(data[0]), int(data[1]), int(data[2])
squad = [0] + [int(x) for x in data[3:3 + n]]
rest = [int(x) for x in data[3 + n:]]
if out == ["-1"]:
    if expected != ["-1"]:
        reject("a valid queue exists, but -1 was printed")
    sys.exit(0)
if len(out) != n:
    reject("the queue must hold exactly n players, or be -1")
place = {}
for i, token in enumerate(out):
    if not token.isdigit() or len(token) > 6 or not 1 <= int(token) <= n:
        reject("every entry must be a player number from 1 to n")
    if int(token) in place:
        reject("a player appears twice")
    place[int(token)] = i
for i in range(k):
    if place[rest[2 * i]] > place[rest[2 * i + 1]]:
        reject("a rule is broken")
spots = {}
for p in range(1, n + 1):
    if squad[p]:
        spots.setdefault(squad[p], []).append(place[p])
for where in spots.values():
    if max(where) - min(where) + 1 != len(where):
        reject("a squad does not stand together")
if expected == ["-1"]:
    reject("this queue is valid although the reference found none")
