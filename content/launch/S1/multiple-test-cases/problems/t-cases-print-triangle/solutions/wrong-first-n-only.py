import sys

data = sys.stdin.read().split()
t = int(data[0])
n = int(data[1])                  # reads n only once, before the loop: every case uses the first height
for tc in range(1, t + 1):
    if tc > 1:
        print()
    for i in range(1, n + 1):
        row = ""
        for j in range(i):
            row += "*"
        print(row)
