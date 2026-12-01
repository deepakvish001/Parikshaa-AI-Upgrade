import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    for s in range(n - i - 1):   # one space too few: the rows are right-aligned to width n - 1
        print(" ", end="")
    for d in range(i, 0, -1):
        print(d, end="")
    print()
