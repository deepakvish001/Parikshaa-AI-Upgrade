import sys

sys.setrecursionlimit(20000)

out = []


# Wrong: the base case says T(1) = 0. One row has 1 laddoo, not 0, so every
# value is 1 too small: 0 2 5 9 ... instead of 1 3 6 10 ...
def triangle(k):
    if k == 1:
        out.append(0)
        return 0
    t = triangle(k - 1) + k
    out.append(t)
    return t


n = int(sys.stdin.read().split()[0])
triangle(n)
print(" ".join(map(str, out)))
