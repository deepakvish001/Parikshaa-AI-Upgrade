import sys


def go(at):
    if at == len(s):
        return 1
    if s[at] == "0":
        return 0
    total = 0
    for end in range(at + 1, min(len(s), at + 3) + 1):
        if lo <= int(s[at:end]) <= hi:
            total += go(end)
    return total


data = sys.stdin.read().split()
s, lo, hi = data[0], int(data[1]), int(data[2])
sys.setrecursionlimit(5000)
print(go(0) % 1000000007)
