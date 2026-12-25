import sys
n, s, k = map(int, sys.stdin.read().split())
seat = s
for _ in range(k % n):
    seat = seat + 1
    if seat > n:
        seat = 1
print(seat)
