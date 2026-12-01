import sys

sys.setrecursionlimit(10000)


# Wrong: "0 runs means nothing to count", so ways(0) returns 0. But reaching exactly 0
# runs is one finished order. With no 1 anywhere at the bottom, every sum is 0.
def ways(n):
    if n <= 0:
        return 0
    return ways(n - 1) + ways(n - 2) + ways(n - 4)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    out.append(str(ways(int(data[1 + q]))))
print("\n".join(out))
