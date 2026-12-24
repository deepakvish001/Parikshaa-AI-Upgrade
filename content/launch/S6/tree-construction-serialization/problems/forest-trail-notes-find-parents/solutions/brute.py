import sys


sys.setrecursionlimit(10000)
data = sys.stdin.read().split()[1:]
at = [0]
out = []


def read(owner):
    x = data[at[0]]
    at[0] += 1
    if x == "1":
        out.append(owner)
        me = len(out)
        read(me)
        read(me)


read(0)
print(*out)
