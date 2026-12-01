import sys

sys.setrecursionlimit(20000)

out = []


# Wrong: adds the row of n stars BEFORE the recursive call, so the biggest row
# comes first and the staircase is printed upside down.
def stairs(n):
    if n == 0:
        return
    out.append("*" * n)
    stairs(n - 1)


n = int(sys.stdin.read().split()[0])
stairs(n)
print("\n".join(out))
