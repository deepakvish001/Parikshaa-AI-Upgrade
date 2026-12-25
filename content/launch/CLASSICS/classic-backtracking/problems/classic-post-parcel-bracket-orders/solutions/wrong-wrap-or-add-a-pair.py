import sys

n, d = map(int, sys.stdin.read().split())
level = {""}
for _ in range(n):
    grown = set()
    for s in level:
        grown.update(["(" + s + ")", "()" + s, s + "()"])
    level = grown


def depth(s):
    best = now = 0
    for c in s:
        now += 1 if c == "(" else -1
        best = max(best, now)
    return best


print("\n".join(sorted(s for s in level if depth(s) <= d)))
