import sys

data = sys.stdin.read().split("\n")
for i in range(1, int(data[0]) + 1):
    token, rotis, name = data[i].split(" ", 2)
    plate = "o" * int(rotis) or "-"
    print("#%04d %s %s" % (int(token), name.strip(" "), plate))
