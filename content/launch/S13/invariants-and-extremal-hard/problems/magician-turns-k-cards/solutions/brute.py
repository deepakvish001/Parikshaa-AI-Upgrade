import sys


def solve(k, a, b):
    if sorted(a) != sorted(b):
        return False
    seen = {a}
    todo = [a]
    while todo:
        u = todo.pop()
        if u == b:
            return True
        for i in range(len(u) - k + 1):
            v = u[:i] + u[i:i + k][::-1] + u[i + k:]
            if v not in seen:
                seen.add(v)
                todo.append(v)
    return False


data = list(map(int, sys.stdin.read().split()))
at = 1
for _ in range(data[0]):
    n, k = data[at], data[at + 1]
    a = tuple(data[at + 2:at + 2 + n])
    b = tuple(data[at + 2 + n:at + 2 + 2 * n])
    at += 2 + 2 * n
    print("YES" if solve(k, a, b) else "NO")
