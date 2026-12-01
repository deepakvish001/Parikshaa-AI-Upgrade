import sys

n = int(sys.stdin.read().split()[0])
steps = 1          # starts at 1, so it counts the numbers in the chain, not the moves
while n != 1:
    if n % 2 == 0:
        n = n // 2
    else:
        n = 3 * n + 1
    steps = steps + 1
print(steps)
