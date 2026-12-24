import sys


sys.setrecursionlimit(10000)


def solve(s):
    if not s:
        return []
    i = 0
    while i < len(s) and s[i].isdigit():
        i += 1
    value = int(s[:i])
    groups = []
    while i < len(s):
        depth, j = 0, i
        while True:
            depth += 1 if s[j] == "(" else (-1 if s[j] == ")" else 0)
            if depth == 0:
                break
            j += 1
        groups.append(s[i + 1 : j])
        i = j + 1
    groups += ["", ""]
    return solve(groups[0]) + [value] + solve(groups[1])


print(*solve(sys.stdin.read().strip()))
