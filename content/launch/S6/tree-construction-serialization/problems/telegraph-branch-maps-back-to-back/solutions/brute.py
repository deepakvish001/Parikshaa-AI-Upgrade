import sys


sys.setrecursionlimit(10000)
data = [int(x) for x in sys.stdin.read().split()][1:]
at = [0]
missing = [0]


def read():
    if at[0] == len(data):
        missing[0] += 1
        return
    x = data[at[0]]
    at[0] += 1
    if x:
        read()
        read()


maps = 0
while at[0] < len(data):
    read()
    if not missing[0]:
        maps += 1
print(maps, missing[0])
