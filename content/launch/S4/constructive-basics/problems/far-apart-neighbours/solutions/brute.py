import sys

# Exhaustive search: build the line from the left, trying every unused roll number that differs
# by at least 2 from the one just placed, and backtrack when stuck. It prints the first line
# found (the smallest in dictionary order), or -1 when the search finds none.
sys.setrecursionlimit(10000)


def search(n, used, p):
    if len(p) == n:
        return True
    for v in range(1, n + 1):
        if not used[v] and (not p or abs(v - p[-1]) >= 2):
            used[v] = True
            p.append(v)
            if search(n, used, p):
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
    out.append(" ".join(map(str, p)) if search(n, [False] * (n + 1), p) else "-1")
print("\n".join(out))
