import sys


def solve(k, s):
    letters = "abcdefghijklmnopqrstuvwxyz"[:k]
    seen = {s}
    todo = [s]
    while todo:
        u = todo.pop()
        for i in range(1, len(u) - 1):
            if u[i - 1] == u[i + 1]:
                for c in letters:
                    v = u[:i] + c + u[i + 1:]
                    if v not in seen:
                        seen.add(v)
                        todo.append(v)
    return len(seen) % 998244353


data = sys.stdin.read().split()
for q in range(int(data[0])):
    print(solve(int(data[1 + 2 * q]), data[2 + 2 * q]))
