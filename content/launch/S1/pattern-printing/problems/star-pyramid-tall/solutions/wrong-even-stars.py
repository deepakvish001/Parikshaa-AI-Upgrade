import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    for s in range(n - i):
        print(" ", end="")
    for t in range(2 * i):             # 2i instead of 2i - 1: every row has one star too many
        print("*", end="")
    print()
