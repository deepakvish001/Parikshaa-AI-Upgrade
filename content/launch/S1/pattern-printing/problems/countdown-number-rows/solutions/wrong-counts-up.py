import sys

n = int(sys.stdin.read().split()[0])
for i in range(1, n + 1):
    for k in range(i, n + 1):          # counts up from i to n: the right numbers, in the wrong order
        if k > i:
            print(" ", end="")
        print(k, end="")
    print()
