import sys

# Exhaustive search: fill the students 1..n in order, trying every unused copy that is not the
# student's own, and backtrack when a student is left with only their own copy. It prints the
# first plan found (the smallest in dictionary order), or -1 when the search finds none.
sys.setrecursionlimit(10000)


def search(i, n, used, p):
    if i > n:
        return True
    for v in range(1, n + 1):
        if v != i and not used[v]:
            used[v] = True
            p.append(v)
            if search(i + 1, n, used, p):
                return True
            p.pop()
            used[v] = False
    return False


data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(1, t + 1):
    n = int(data[c])
    p = []
    if search(1, n, [False] * (n + 1), p):
        out.append(" ".join(map(str, p)))
    else:
        out.append("-1")
print("\n".join(out))
