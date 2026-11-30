import sys

sys.setrecursionlimit(20000)

out = []


# Wrong: the base case also says its own number, so a 0 comes out first.
def count_up(n):
    if n == 0:
        out.append(0)
        return
    count_up(n - 1)
    out.append(n)


n = int(sys.stdin.read().split()[0])
count_up(n)
print(" ".join(map(str, out)))
