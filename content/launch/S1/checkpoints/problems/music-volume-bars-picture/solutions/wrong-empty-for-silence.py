import sys


data = iter(map(int, sys.stdin.read().split()))
n = next(data)
for _ in range(n):
    h = next(data)
    line = "#" * h  # viz: bar
    print(line)
