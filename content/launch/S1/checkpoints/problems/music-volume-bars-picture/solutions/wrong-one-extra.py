import sys


data = iter(map(int, sys.stdin.read().split()))
n = next(data)
for _ in range(n):
    h = next(data)
    line = "#" * (h + 1) if h > 0 else "-"  # viz: bar
    print(line)
