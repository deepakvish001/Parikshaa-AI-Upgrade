import sys


data = sys.stdin.read().split()
at = 1
for _ in range(int(data[0])):
    n = int(data[at])
    at += 1
    blank = 0
    for x in data[at:at + n]:
        if x == "-":
            blank += 1
    at += n
    print(blank)
