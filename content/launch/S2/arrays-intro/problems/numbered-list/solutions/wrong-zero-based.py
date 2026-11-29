import sys


# Wrong: prints the box index i itself, so the list starts at "0:" instead of "1:".
def print_numbered(a):
    n = len(a)
    for i in range(n):
        sys.stdout.write(str(i) + ": " + str(a[i]) + "\n")


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print_numbered(a)
