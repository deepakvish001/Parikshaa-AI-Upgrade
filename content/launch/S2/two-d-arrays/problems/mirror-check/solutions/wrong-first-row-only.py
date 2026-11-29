import sys


# Wrong: compares row 0 with column 0 and stops there, so a broken pair lower down is never seen.
def is_symmetric(g):
    n = len(g)
    for j in range(n):
        if g[0][j] != g[j][0]:
            return False
    return True


data = sys.stdin.read().split()
n = int(data[0])
g = [[int(x) for x in data[1 + i * n:1 + (i + 1) * n]] for i in range(n)]
print("YES" if is_symmetric(g) else "NO")
