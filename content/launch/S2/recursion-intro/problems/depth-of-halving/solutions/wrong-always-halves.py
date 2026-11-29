import sys

sys.setrecursionlimit(20000)

deepest = 0


# Wrong: halves every number, odd ones too (7 // 2 = 3), so the "subtract 1" steps
# are never counted: 7 gives 2 steps instead of 4.
def steps(n, level):
    global deepest
    if n == 1:
        deepest = level
        return 0
    return 1 + steps(n // 2, level + 1)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    deepest = 0
    f = steps(int(data[1 + q]), 1)
    out.append(f"{f} {deepest}")
print("\n".join(out))
