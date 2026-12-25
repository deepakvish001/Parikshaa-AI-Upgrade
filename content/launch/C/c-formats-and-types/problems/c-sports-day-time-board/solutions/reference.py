import sys

data = sys.stdin.read().split()
n, cut = int(data[0]), int(data[1])
for i in range(n):
    name, seconds = data[2 + 2 * i], float(data[3 + 2 * i])
    print("[" + name[:cut].ljust(8) + "][" + format(seconds, ".2f").rjust(7) + "]")
