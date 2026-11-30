import sys

sys.setrecursionlimit(20000)

out = []


# Wrong: stops at n == 1 and says 1 only once, so the bottom step is merged:
# 3 2 1 2 3 instead of 3 2 1 1 2 3.
def down_and_back(n):
    if n == 1:
        out.append(1)
        return
    out.append(n)
    down_and_back(n - 1)
    out.append(n)


n = int(sys.stdin.read().split()[0])
down_and_back(n)
print(" ".join(map(str, out)))
