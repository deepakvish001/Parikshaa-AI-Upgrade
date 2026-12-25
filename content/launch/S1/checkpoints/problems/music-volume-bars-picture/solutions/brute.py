import sys
d = list(map(int, sys.stdin.read().split()))
for h in d[1:]:
    if h == 0:
        sys.stdout.write("-")
    for _ in range(h):
        sys.stdout.write("#")
    sys.stdout.write("\n")
