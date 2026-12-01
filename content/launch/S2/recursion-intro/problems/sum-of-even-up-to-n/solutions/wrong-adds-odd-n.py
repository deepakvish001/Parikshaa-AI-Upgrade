import sys

sys.setrecursionlimit(20000)


# Wrong: for an odd n it still adds n itself before going to n - 1,
# so 7 gives 7 + 6 + 4 + 2 = 19 instead of 12.
def even_sum(n):
    if n < 2:
        return 0
    if n % 2 == 1:
        return n + even_sum(n - 1)
    return n + even_sum(n - 2)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    out.append(str(even_sum(int(data[1 + k]))))
print("\n".join(out))
